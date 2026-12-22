package pl.nauka;

import com.jayway.jsonpath.JsonPath;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.web.servlet.MockMvc;
import pl.nauka.material.MaterialService;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.user;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/** R-111: ścieżka nauki — etapy, porcja dnia, przejście etapu, równolegle ze zwykłym celem. */
@SpringBootTest(properties = {
    "nauka.admin.password=test-haslo-123",
    "spring.datasource.url=jdbc:sqlite:target/test-${random.uuid}.db",
    "server.servlet.session.cookie.secure=false",
    "nauka.test.context=sciezka"
})
@AutoConfigureMockMvc
class SciezkaTest {

    @Autowired
    MockMvc mvc;
    @Autowired
    JdbcTemplate jdbc;
    @Autowired
    MaterialService material;

    String wyslij(String url, String body) throws Exception {
        return mvc.perform(post(url).with(csrf()).with(user("rodzic").roles("ADMIN")).contentType(MediaType.APPLICATION_JSON).content(body))
            .andExpect(status().isOk()).andReturn().getResponse().getContentAsString();
    }

    String getAdmin(String url) throws Exception {
        return mvc.perform(get(url).with(user("rodzic").roles("ADMIN"))).andExpect(status().isOk()).andReturn().getResponse().getContentAsString();
    }

    /** Dwa pierwsze zestawy z pytaniami w obszarze „angielski”. */
    List<String> dwaZestawy() {
        return material.tree().stream().filter(a -> a.id().equals("angielski")).findFirst().orElseThrow().topics().stream()
            .flatMap(t -> t.sets().stream()).filter(s -> !material.items(List.of(s.id())).isEmpty()).map(MaterialService.SetInfo::id)
            .limit(2).toList();
    }

    @Test
    @DisplayName("[R-111] ścieżka: porcja dnia z bieżącego etapu, stała w ciągu dnia, przejście do etapu 2, obok zwykłego celu")
    void sciezka() throws Exception {
        List<String> z = dwaZestawy();
        assertThat(z).hasSize(2);
        long zwykly = ((Number) JsonPath.read(wyslij("/api/goals", "{\"areaId\":\"angielski\",\"name\":\"Zwykły\",\"setIds\":[\"" + z.get(0) + "\"]}"),
            "$.goal.id")).longValue();
        String body = "{\"areaId\":\"angielski\",\"name\":\"Ścieżka\",\"path\":{\"newPerDay\":3,\"maxReviews\":5,\"advancePct\":80,"
            + "\"stages\":[{\"name\":\"E1\",\"setIds\":[\"" + z.get(0) + "\"]},{\"name\":\"E2\",\"setIds\":[\"" + z.get(1) + "\"]}]}}";
        String v = wyslij("/api/goals", body);
        long id = ((Number) JsonPath.read(v, "$.goal.id")).longValue();
        assertThat((Integer) JsonPath.read(v, "$.path.stage")).isEqualTo(1);
        assertThat((Integer) JsonPath.read(v, "$.path.stages")).isEqualTo(2);
        assertThat((Integer) JsonPath.read(v, "$.path.newLeft")).isEqualTo(3);

        // zwykły cel w tym samym obszarze dalej aktywny — ścieżka go nie zakończyła
        String lista = getAdmin("/api/goals?student=1");
        assertThat((List<String>) JsonPath.read(lista, "$[?(@.goal.id == " + zwykly + ")].goal.status")).containsExactly("aktywny");

        // porcja: 3 nowe pytania z etapu 1
        String items = mvc.perform(get("/api/goals/" + id + "/items")).andExpect(status().isOk()).andReturn().getResponse().getContentAsString();
        List<String> keys = JsonPath.read(items, "$[*].key");
        List<String> sets = JsonPath.read(items, "$[*].setId");
        assertThat(keys).hasSize(3);
        assertThat(sets).containsOnly(z.get(0));

        // poznane dziś zostają w porcji do końca dnia (porcja się nie przesuwa)
        String teraz = Instant.now().toString();
        for (String k : keys) jdbc.update("INSERT OR REPLACE INTO learned(student_id, set_id, item_key, at) VALUES (1, ?, ?, ?)", z.get(0), k, teraz);
        String items2 = mvc.perform(get("/api/goals/" + id + "/items")).andReturn().getResponse().getContentAsString();
        assertThat((List<String>) JsonPath.read(items2, "$[*].key")).containsExactlyElementsOf(keys);
        String v2 = getAdmin("/api/goals?student=1");
        assertThat((List<Integer>) JsonPath.read(v2, "$[?(@.goal.id == " + id + ")].path.newToday")).containsExactly(3);

        // etap 1 opanowany (wczoraj) → bieżący etap 2, porcja z drugiego zestawu
        String wczoraj = Instant.now().minus(1, ChronoUnit.DAYS).toString();
        for (var it : material.items(List.of(z.get(0)))) {
            jdbc.update("INSERT OR REPLACE INTO learned(student_id, set_id, item_key, at) VALUES (1, ?, ?, ?)", z.get(0), it.key(), wczoraj);
            jdbc.update("INSERT OR REPLACE INTO progress(student_id, set_id, item_key, level, ok, bad, last_at) VALUES (1, ?, ?, 5, 5, 0, ?)",
                z.get(0), it.key(), wczoraj);
        }
        String v3 = getAdmin("/api/goals?student=1");
        assertThat((List<Integer>) JsonPath.read(v3, "$[?(@.goal.id == " + id + ")].path.stage")).containsExactly(2);
        String items3 = mvc.perform(get("/api/goals/" + id + "/items")).andReturn().getResponse().getContentAsString();
        assertThat((List<String>) JsonPath.read(items3, "$[*].setId")).contains(z.get(1));

        // ekran startowy: osobne karty zwykłego celu i ścieżki
        String home = mvc.perform(get("/api/home")).andExpect(status().isOk()).andReturn().getResponse().getContentAsString();
        assertThat((List<Object>) JsonPath.read(home, "$[?(@.goal.goal.id == " + id + ")]")).hasSize(1);
        assertThat((List<Object>) JsonPath.read(home, "$[?(@.goal.goal.id == " + zwykly + ")]")).hasSize(1);
    }

    @Test
    @DisplayName("[R-111] ścieżka: serwer odrzuca złe ustawienia")
    void walidacja() throws Exception {
        String z = dwaZestawy().get(0);
        for (String path : List.of("{\"stages\":[]}", "{\"stages\":[{\"name\":\"E\",\"setIds\":[]}]}",
            "{\"newPerDay\":0,\"stages\":[{\"name\":\"E\",\"setIds\":[\"" + z + "\"]}]}",
            "{\"advancePct\":40,\"stages\":[{\"name\":\"E\",\"setIds\":[\"" + z + "\"]}]}",
            "{\"stages\":[{\"name\":\"E\",\"setIds\":[\"tab\"]}]}")) {
            mvc.perform(post("/api/goals").with(csrf()).with(user("rodzic").roles("ADMIN")).contentType(MediaType.APPLICATION_JSON)
                .content("{\"areaId\":\"angielski\",\"name\":\"S\",\"path\":" + path + "}")).andExpect(status().isBadRequest());
        }
    }
}
