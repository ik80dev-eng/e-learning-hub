package pl.nauka;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.springframework.test.web.servlet.MockMvc;
import pl.nauka.paczka.MagazynObrazow;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.zip.ZipEntry;
import java.util.zip.ZipInputStream;
import java.util.zip.ZipOutputStream;

import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.containsString;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.user;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.multipart;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/** R-95–R-99: paczki materiału w formacie kanonicznym, magazyn obrazków po skrócie, raport braków. */
@SpringBootTest(properties = {
    "nauka.admin.password=test-haslo-123",
    "spring.datasource.url=jdbc:sqlite:target/test-${random.uuid}.db",
    "server.servlet.session.cookie.secure=false"
})
@AutoConfigureMockMvc
class PaczkaTest {

    @Autowired
    MockMvc mvc;
    @Autowired
    JdbcTemplate jdbc;
    @Autowired
    ObjectMapper mapper;

    static String obrazyDir;

    @DynamicPropertySource
    static void imagesDir(DynamicPropertyRegistry r) {
        obrazyDir = "target/test-paczka-obrazy-" + UUID.randomUUID();
        r.add("nauka.images.dir", () -> obrazyDir);
    }

    static final byte[] SVG = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 10 10\"><rect width=\"10\" height=\"10\"/></svg>"
        .getBytes(StandardCharsets.UTF_8);
    static final String HEX = MagazynObrazow.sha256(SVG);

    static final String OBSZARY = """
        {"format": 1, "obszary": [{"id": "it", "nazwa": "Inżynieria oprogramowania"}],
         "tematy": [{"id": "it-test-paczka", "obszar": "it", "nazwa": "Test · Paczki", "app": "cwicz"}]}
        """;

    static String zestaw(String id, String tresc1, boolean zDrugim) {
        String drugie = zDrugim ? """
            , {"id": "%s-02", "tresc": "Drugie pytanie", "odpowiedzi": ["B"], "bledne": ["C", "D"], "trudnosc": 30}
            """.formatted(id) : "";
        return """
            {"format": 1, "id": "%s", "temat": "it-test-paczka", "nazwa": "Zestaw %s",
             "pytania": [
               {"id": "%s-01", "tresc": "%s [obraz sha256:%s.svg]", "odpowiedzi": ["A"], "bledne": ["X", "Y"],
                "wyjasnienie": "Bo A", "kod": {"jezyk": "java", "tekst": "int a = 1;"}, "trudnosc": 40}
               %s
             ]}
            """.formatted(id, id, id, tresc1, HEX, drugie);
    }

    static byte[] zip(Map<String, byte[]> pliki) throws Exception {
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        try (ZipOutputStream z = new ZipOutputStream(out)) {
            for (Map.Entry<String, byte[]> e : pliki.entrySet()) {
                z.putNextEntry(new ZipEntry(e.getKey()));
                z.write(e.getValue());
                z.closeEntry();
            }
        }
        return out.toByteArray();
    }

    static Map<String, byte[]> paczka(String id, String tresc1, boolean zDrugim) {
        Map<String, byte[]> m = new LinkedHashMap<>();
        m.put("obszary.json", OBSZARY.getBytes(StandardCharsets.UTF_8));
        m.put("zestawy/" + id + ".json", zestaw(id, tresc1, zDrugim).getBytes(StandardCharsets.UTF_8));
        m.put("obrazy/" + HEX + ".svg", SVG);
        return m;
    }

    JsonNode importuj(byte[] zip, boolean proba) throws Exception {
        String body = mvc.perform(multipart("/api/material/paczka").file(new MockMultipartFile("plik", "paczka.zip", "application/zip", zip))
                .param("proba", String.valueOf(proba)).with(csrf()).with(user("rodzic").roles("ADMIN")))
            .andExpect(status().isOk()).andReturn().getResponse().getContentAsString(StandardCharsets.UTF_8);
        return mapper.readTree(body);
    }

    @Test
    @DisplayName("[R-96] podgląd nie zapisuje; zastosowanie zapisuje zestaw z identyfikatorami z pliku, kodem, trudnością i obrazkiem po skrócie [R-97]")
    void probaPotemZastosowanie() throws Exception {
        byte[] p = zip(paczka("pk-a", "Pierwsze pytanie", true));
        boolean obrazekByl = Files.exists(Path.of(obrazyDir, MagazynObrazow.sciezka(HEX, "svg")));   // inne testy tej klasy mogły go już zapisać
        JsonNode proba = importuj(p, true);
        assertThat(proba.path("zastosowano").asBoolean()).isFalse();
        assertThat(proba.path("bledy").size()).isZero();
        assertThat(proba.path("zestawy").get(0).path("stan").asText()).isEqualTo("nowy");
        assertThat(proba.path("zestawy").get(0).path("nowe").size()).isEqualTo(2);
        assertThat(proba.path("obrazkiNowe").asInt()).isEqualTo(obrazekByl ? 0 : 1);
        assertThat(proba.path("obrazkiNowe").asInt() + proba.path("obrazkiIstniejace").asInt()).isEqualTo(1);
        assertThat(jdbc.queryForObject("SELECT COUNT(*) FROM item_set WHERE id = 'pk-a'", Integer.class)).isZero();
        assertThat(Files.exists(Path.of(obrazyDir, MagazynObrazow.sciezka(HEX, "svg")))).isEqualTo(obrazekByl);

        JsonNode zapis = importuj(p, false);
        assertThat(zapis.path("zastosowano").asBoolean()).isTrue();
        List<String> klucze = jdbc.queryForList("SELECT item_key FROM item WHERE set_id = 'pk-a' ORDER BY ord", String.class);
        assertThat(klucze).containsExactly("pk-a-01", "pk-a-02");
        String sciezka = MagazynObrazow.sciezka(HEX, "svg");
        assertThat(jdbc.queryForObject("SELECT question FROM item WHERE item_key = 'pk-a-01'", String.class))
            .isEqualTo("Pierwsze pytanie [obraz " + sciezka + "]");
        assertThat(jdbc.queryForObject("SELECT kod FROM item WHERE item_key = 'pk-a-01'", String.class)).contains("int a = 1;");
        assertThat(jdbc.queryForObject("SELECT difficulty FROM item_difficulty WHERE set_id = 'pk-a' AND item_key = 'pk-a-02'", Integer.class))
            .isEqualTo(30);
        assertThat(jdbc.queryForObject("SELECT name FROM topic WHERE id = 'it-test-paczka'", String.class)).isEqualTo("Test · Paczki");
        assertThat(Files.readAllBytes(Path.of(obrazyDir, sciezka))).isEqualTo(SVG);
        mvc.perform(get("/obrazy/" + sciezka))
            .andExpect(status().isOk())
            .andExpect(header().string("Cache-Control", containsString("immutable")));

        // ta sama paczka drugi raz: nic do zrobienia
        JsonNode znowu = importuj(p, true);
        assertThat(znowu.path("zestawy").get(0).path("stan").asText()).isEqualTo("bez zmian");
        assertThat(znowu.path("obrazkiIstniejace").asInt()).isEqualTo(1);
    }

    @Test
    @DisplayName("[R-96] poprawka treści zachowuje identyfikator i postęp ucznia; usunięte pytanie znika z zestawu")
    void poprawkaZachowujePostep() throws Exception {
        importuj(zip(paczka("pk-b", "Stara treść", true)), false);
        jdbc.update("INSERT INTO progress(student_id, set_id, item_key, level, ok, bad) VALUES (1, 'pk-b', 'pk-b-01', 4, 8, 1)");

        JsonNode raport = importuj(zip(paczka("pk-b", "Całkiem nowa, poprawiona treść z kodem", false)), false);
        JsonNode z = raport.path("zestawy").get(0);
        assertThat(z.path("stan").asText()).isEqualTo("zmieniony");
        assertThat(z.path("zmienione").get(0).asText()).isEqualTo("pk-b-01");
        assertThat(z.path("usuniete").get(0).asText()).isEqualTo("pk-b-02");
        assertThat(jdbc.queryForList("SELECT item_key FROM item WHERE set_id = 'pk-b'", String.class)).containsExactly("pk-b-01");
        assertThat(jdbc.queryForObject("SELECT level FROM progress WHERE set_id = 'pk-b' AND item_key = 'pk-b-01'", Integer.class)).isEqualTo(4);
        assertThat(jdbc.queryForObject("SELECT COUNT(*) FROM item_difficulty WHERE set_id = 'pk-b' AND item_key = 'pk-b-02'", Integer.class)).isZero();
    }

    @Test
    @DisplayName("[R-96][R-98] błędy blokują import: brak odpowiedzi, błędna = poprawnej, nieznany temat, zły skrót, SVG ze skryptem, ścieżka z ..")
    void bledyBlokujaImport() throws Exception {
        byte[] zly = "<svg><script>alert(1)</script></svg>".getBytes(StandardCharsets.UTF_8);
        Map<String, byte[]> m = new LinkedHashMap<>();
        m.put("zestawy/pk-zly.json", """
            {"format": 1, "id": "pk-zly", "temat": "nie-ma-takiego", "nazwa": "Zły",
             "pytania": [{"id": "pk-zly-01", "tresc": "Q", "odpowiedzi": []},
                         {"id": "pk-zly-02", "tresc": "Q2", "odpowiedzi": ["A"], "bledne": ["A", "B"]}]}
            """.getBytes(StandardCharsets.UTF_8));
        m.put("obrazy/" + "0".repeat(64) + ".svg", SVG);
        m.put("obrazy/" + MagazynObrazow.sha256(zly) + ".svg", zly);
        m.put("../poza.json", "{}".getBytes(StandardCharsets.UTF_8));
        JsonNode raport = importuj(zip(m), false);
        assertThat(raport.path("zastosowano").asBoolean()).isFalse();
        List<String> opisy = new ArrayList<>();
        raport.path("bledy").forEach(b -> opisy.add(b.path("opis").asText()));
        assertThat(opisy).anyMatch(o -> o.startsWith("nieznany temat"));
        assertThat(opisy).anyMatch(o -> o.startsWith("brak odpowiedzi"));
        assertThat(opisy).anyMatch(o -> o.startsWith("błędna odpowiedź równa poprawnej"));
        assertThat(opisy).anyMatch(o -> o.startsWith("skrót nie zgadza się"));
        assertThat(opisy).anyMatch(o -> o.contains("niedozwolony element"));
        assertThat(opisy).anyMatch(o -> o.startsWith("niedozwolona ścieżka"));
        assertThat(jdbc.queryForObject("SELECT COUNT(*) FROM item_set WHERE id = 'pk-zly'", Integer.class)).isZero();
    }

    @Test
    @DisplayName("[R-96] tylko rodzic importuje i eksportuje")
    void tylkoRodzic() throws Exception {
        mvc.perform(multipart("/api/material/paczka").file(new MockMultipartFile("plik", "p.zip", "application/zip", zip(paczka("pk-c", "Q", false))))
            .with(csrf())).andExpect(status().is3xxRedirection());
        mvc.perform(get("/api/material/paczka")).andExpect(status().is3xxRedirection());
        mvc.perform(get("/api/material/braki")).andExpect(status().is3xxRedirection());
    }

    @Test
    @DisplayName("[R-95] eksport całego materiału i ponowny import: żadnych zmian w pytaniach (identyfikatory = obecne klucze)")
    void eksportIPonownyImport() throws Exception {
        importuj(zip(paczka("pk-d", "Pytanie z obrazkiem", true)), false);
        byte[] eksport = mvc.perform(get("/api/material/paczka").with(user("rodzic").roles("ADMIN")))
            .andExpect(status().isOk())
            .andExpect(header().string("Content-Disposition", containsString("material-")))
            .andReturn().getResponse().getContentAsByteArray();
        Map<String, byte[]> pliki = new LinkedHashMap<>();
        try (ZipInputStream z = new ZipInputStream(new ByteArrayInputStream(eksport))) {
            ZipEntry e;
            while ((e = z.getNextEntry()) != null) pliki.put(e.getName(), z.readAllBytes());
        }
        assertThat(pliki).containsKeys("obszary.json", "zestawy/pk-d.json", "obrazy/" + HEX + ".svg");
        assertThat(new String(pliki.get("zestawy/pk-d.json"), StandardCharsets.UTF_8)).contains("[obraz sha256:" + HEX + ".svg]");
        Integer zestawow = jdbc.queryForObject("SELECT COUNT(*) FROM item_set", Integer.class);
        assertThat(pliki.keySet().stream().filter(k -> k.startsWith("zestawy/")).count()).isEqualTo(zestawow.longValue());

        JsonNode raport = importuj(eksport, true);
        List<String> zmiany = new ArrayList<>();
        raport.path("zestawy").forEach(z -> {
            int n = z.path("nowe").size() + z.path("zmienione").size() + z.path("usuniete").size();
            if (n > 0) zmiany.add(z.path("id").asText() + ": " + n);
        });
        assertThat(zmiany).as("eksport i ponowny import nie zmieniają pytań").isEmpty();
    }

    @Test
    @DisplayName("[R-99] raport braków: temat poniżej celu, pytanie bez wyjaśnienia")
    void raportBrakow() throws Exception {
        importuj(zip(paczka("pk-e", "Q", true)), false);
        JsonNode b = mapper.readTree(mvc.perform(get("/api/material/braki").param("cel", "150").with(user("rodzic").roles("ADMIN")))
            .andExpect(status().isOk()).andReturn().getResponse().getContentAsString(StandardCharsets.UTF_8));
        List<String> tematy = new ArrayList<>();
        b.path("tematy").forEach(t -> tematy.add(t.path("id").asText()));
        assertThat(tematy).contains("it-test-paczka");
        List<String> bezWyj = new ArrayList<>();
        b.path("bezWyjasnienia").forEach(p -> bezWyj.add(p.path("pytanie").asText()));
        assertThat(bezWyj).contains("pk-e-02");
    }
}
