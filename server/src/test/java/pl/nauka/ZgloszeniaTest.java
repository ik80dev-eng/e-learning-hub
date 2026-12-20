package pl.nauka;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.request.MockHttpServletRequestBuilder;

import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.user;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/** R-103: zgłaszanie pytań przez ucznia i kolejka poprawek w panelu rodzica. */
@SpringBootTest(properties = {
    "nauka.admin.password=test-haslo-123",
    "spring.datasource.url=jdbc:sqlite:target/test-${random.uuid}.db",
    "server.servlet.session.cookie.secure=false"
})
@AutoConfigureMockMvc
class ZgloszeniaTest {

    @Autowired
    MockMvc mvc;
    @Autowired
    JdbcTemplate jdbc;
    @Autowired
    ObjectMapper mapper;

    private long uczen(String imie) {
        jdbc.update("INSERT INTO student(name) VALUES (?)", imie);
        return jdbc.queryForObject("SELECT MAX(id) FROM student", Long.class);
    }

    private Map<String, Object> pytanie() {
        return jdbc.queryForMap("SELECT set_id, item_key, question FROM item ORDER BY set_id, ord LIMIT 1");
    }

    private MockHttpServletRequestBuilder json(MockHttpServletRequestBuilder b, Object body) throws Exception {
        return b.with(csrf()).contentType(MediaType.APPLICATION_JSON).content(mapper.writeValueAsString(body));
    }

    private JsonNode lista(String stan) throws Exception {
        return mapper.readTree(mvc.perform(get("/api/zgloszenia").param("stan", stan).with(user("rodzic").roles("ADMIN")))
            .andExpect(status().isOk()).andReturn().getResponse().getContentAsString());
    }

    @Test
    @DisplayName("[R-103] uczeń zgłasza pytanie; rodzic widzi je w kolejce z treścią i powodem, oznacza jako poprawione")
    void zgloszenieIKolejka() throws Exception {
        long seba = uczen("Seba-zgl");
        Map<String, Object> p = pytanie();
        String body = mvc.perform(json(post("/api/zgloszenia").header("X-Student", seba),
                Map.of("setId", p.get("set_id"), "itemKey", p.get("item_key"), "powod", "odpowiedz", "komentarz", "chyba jest literówka")))
            .andExpect(status().isOk()).andReturn().getResponse().getContentAsString();
        long id = mapper.readTree(body).get("id").asLong();

        // to samo zgłoszenie drugi raz nie tworzy duplikatu
        String drugi = mvc.perform(json(post("/api/zgloszenia").header("X-Student", seba),
                Map.of("setId", p.get("set_id"), "itemKey", p.get("item_key"), "powod", "odpowiedz")))
            .andExpect(status().isOk()).andReturn().getResponse().getContentAsString();
        assertThat(mapper.readTree(drugi).get("id").asLong()).isEqualTo(id);

        JsonNode z = null;
        for (JsonNode n : lista("nowe")) if (n.get("id").asLong() == id) z = n;
        assertThat(z).isNotNull();
        assertThat(z.get("uczen").asText()).isEqualTo("Seba-zgl");
        assertThat(z.get("pytanie").asText()).isEqualTo(p.get("question"));
        assertThat(z.get("powod").asText()).isEqualTo("odpowiedz");
        assertThat(z.get("komentarz").asText()).isEqualTo("chyba jest literówka");
        assertThat(z.get("pytanieIstnieje").asBoolean()).isTrue();
        assertThat(z.get("zgloszenPytania").asInt()).isEqualTo(1);

        mvc.perform(get("/api/zgloszenia/licznik").with(user("rodzic").roles("ADMIN"))).andExpect(status().isOk());
        mvc.perform(json(put("/api/zgloszenia/" + id), Map.of("stan", "poprawione")).with(user("rodzic").roles("ADMIN")))
            .andExpect(status().isOk());
        assertThat(lista("nowe").findValues("id").stream().map(JsonNode::asLong)).doesNotContain(id);
        assertThat(lista("poprawione").findValues("id").stream().map(JsonNode::asLong)).contains(id);
        assertThat(jdbc.queryForObject("SELECT resolved_at FROM question_report WHERE id = ?", String.class, id)).isNotNull();

        // przywrócenie do „nowe” czyści datę zamknięcia
        mvc.perform(json(put("/api/zgloszenia/" + id), Map.of("stan", "nowe")).with(user("rodzic").roles("ADMIN")))
            .andExpect(status().isOk());
        assertThat(jdbc.queryForObject("SELECT resolved_at FROM question_report WHERE id = ?", String.class, id)).isNull();
    }

    @Test
    @DisplayName("[R-103] złe dane: nieznany powód, „inne” bez komentarza, nieistniejące pytanie, za długi komentarz")
    void walidacja() throws Exception {
        long u = uczen("Walidacja-zgl");
        Map<String, Object> p = pytanie();
        mvc.perform(json(post("/api/zgloszenia").header("X-Student", u), Map.of("setId", p.get("set_id"), "itemKey", p.get("item_key"), "powod", "nudne")))
            .andExpect(status().isBadRequest());
        mvc.perform(json(post("/api/zgloszenia").header("X-Student", u), Map.of("setId", p.get("set_id"), "itemKey", p.get("item_key"), "powod", "inne")))
            .andExpect(status().isBadRequest());
        mvc.perform(json(post("/api/zgloszenia").header("X-Student", u), Map.of("setId", p.get("set_id"), "itemKey", "nie-ma-takiego", "powod", "niejasne")))
            .andExpect(status().isNotFound());
        mvc.perform(json(post("/api/zgloszenia").header("X-Student", u),
                Map.of("setId", p.get("set_id"), "itemKey", p.get("item_key"), "powod", "inne", "komentarz", "x".repeat(501))))
            .andExpect(status().isBadRequest());
        mvc.perform(json(put("/api/zgloszenia/999999"), Map.of("stan", "odrzucone")).with(user("rodzic").roles("ADMIN")))
            .andExpect(status().isNotFound());
        mvc.perform(get("/api/zgloszenia").param("stan", "dziwne").with(user("rodzic").roles("ADMIN")))
            .andExpect(status().isBadRequest());
    }

    @Test
    @DisplayName("[R-103] kolejkę widzi i zmienia tylko rodzic; uczeń z PIN-em musi mieć token")
    void dostep() throws Exception {
        mvc.perform(get("/api/zgloszenia")).andExpect(status().is3xxRedirection());   // bez logowania: na stronę logowania
        mvc.perform(json(put("/api/zgloszenia/1"), Map.of("stan", "odrzucone"))).andExpect(status().is3xxRedirection());

        long tata = uczen("Tata-zgl");
        mvc.perform(json(put("/api/students/" + tata + "/pin"), Map.of("pin", "2468")).with(user("rodzic").roles("ADMIN")))
            .andExpect(status().isOk());
        Map<String, Object> p = pytanie();
        mvc.perform(json(post("/api/zgloszenia").header("X-Student", tata), Map.of("setId", p.get("set_id"), "itemKey", p.get("item_key"), "powod", "niejasne")))
            .andExpect(status().isUnauthorized());
    }
}
