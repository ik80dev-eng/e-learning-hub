package pl.nauka;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.core.io.ClassPathResource;
import org.springframework.http.MediaType;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.springframework.test.web.servlet.MockMvc;
import pl.nauka.material.ItemMatcher;

import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.Statement;
import java.util.List;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.user;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * R-90: Flyway na bazie sprzed Flywaya (jak na malince) i stały identyfikator pytania przy edycji zestawu.
 */
@SpringBootTest(properties = {
    "nauka.admin.password=test-haslo-123",
    "server.servlet.session.cookie.secure=false"
})
@AutoConfigureMockMvc
class MigracjaTest {

    /** Baza „z malinki”: schemat V1 bez historii Flywaya, zestaw, postęp ucznia i trudność po starych kluczach. */
    @DynamicPropertySource
    static void staraBaza(DynamicPropertyRegistry r) throws Exception {
        Path f = Path.of("target", "test-migracja-" + UUID.randomUUID() + ".db");
        Files.createDirectories(f.getParent());
        String v1 = new ClassPathResource("db/migration/V1__schemat.sql").getContentAsString(StandardCharsets.UTF_8);
        StringBuilder bez = new StringBuilder();
        for (String line : v1.split("\n")) bez.append(line.replaceAll("--.*$", "")).append('\n');
        try (Connection c = DriverManager.getConnection("jdbc:sqlite:" + f); Statement st = c.createStatement()) {
            for (String sql : bez.toString().split(";")) if (!sql.isBlank()) st.execute(sql);
            st.execute("INSERT INTO area(id, name) VALUES ('angielski', 'Angielski')");
            st.execute("INSERT INTO topic(id, area_id, name, app) VALUES ('mig', 'angielski', 'Migracja', 'cwicz')");
            st.execute("INSERT INTO item_set(id, topic_id, name, source_text, updated_at) VALUES ('mig', 'mig', 'Migracja', "
                + "'koń = hrose\npies = dog', '2026-12-01T00:00:00Z')");
            st.execute("INSERT INTO item(set_id, item_key, ord, question, answers, wrong) VALUES "
                + "('mig', 'koń→hrose', 0, 'koń', '[\"hrose\"]', '[]'), ('mig', 'pies→dog', 1, 'pies', '[\"dog\"]', '[]')");
            st.execute("INSERT INTO student(id, name) VALUES (1, 'Sebastian')");
            st.execute("INSERT INTO progress(student_id, set_id, item_key, level, ok, bad) VALUES (1, 'mig', 'koń→hrose', 4, 9, 1)");
            st.execute("INSERT INTO learned(student_id, set_id, item_key, at) VALUES (1, 'mig', 'koń→hrose', '2026-12-01T00:00:00Z')");
            st.execute("INSERT INTO item_difficulty(set_id, item_key, difficulty) VALUES ('mig', 'koń→hrose', 12)");
        }
        r.add("spring.datasource.url", () -> "jdbc:sqlite:" + f);
    }

    @Autowired
    MockMvc mvc;

    @Autowired
    JdbcTemplate jdbc;

    @Test
    @DisplayName("[R-90] Flyway: istniejąca baza dostaje baseline 1, potem V2 i V3; dane i postęp zostają")
    void flywayNaStarejBazie() {
        List<String> wersje = jdbc.queryForList(
            "SELECT version FROM flyway_schema_history WHERE success = 1 ORDER BY installed_rank", String.class);
        assertThat(wersje).startsWith("1", "2", "3");   // kolejne migracje (V4…) dochodzą z nowymi wymaganiami
        assertThat(jdbc.queryForObject("SELECT type FROM flyway_schema_history WHERE version = '1'", String.class))
            .isEqualTo("BASELINE");
        assertThat(jdbc.queryForObject("SELECT COUNT(*) FROM item WHERE content_key IS NULL", Integer.class)).isZero();
        assertThat(jdbc.queryForObject("SELECT level FROM progress WHERE student_id = 1 AND item_key = 'koń→hrose'",
            Integer.class)).isEqualTo(4);
        // materiał startowy dalej trafia do bazy (SeedLoader po migracjach)
        assertThat(jdbc.queryForObject("SELECT COUNT(*) FROM item_set WHERE id = 'be'", Integer.class)).isEqualTo(1);
    }

    @Test
    @DisplayName("[R-90] poprawka literówki zachowuje identyfikator pytania, postęp, „poznane” i trudność; nowe pytanie dostaje nowy")
    void edycjaZachowujeIdentyfikator() throws Exception {
        mvc.perform(put("/api/sets/mig").with(csrf()).with(user("rodzic").roles("ADMIN"))
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"topicId\":\"mig\",\"name\":\"Migracja\",\"reverse\":false,"
                    + "\"text\":\"koń = horse\\nryba = fish\"}"))
            .andExpect(status().isOk());
        List<String> klucze = jdbc.queryForList("SELECT item_key FROM item WHERE set_id = 'mig' ORDER BY ord", String.class);
        assertThat(klucze).containsExactly("koń→hrose", "ryba→fish");
        assertThat(jdbc.queryForObject("SELECT content_key FROM item WHERE set_id = 'mig' AND ord = 0", String.class))
            .isEqualTo("koń→horse");
        // postęp, „poznane” i trudność wiszą na identyfikatorze, który się nie zmienił
        assertThat(jdbc.queryForObject("SELECT COUNT(*) FROM item i JOIN progress p ON p.set_id = i.set_id "
            + "AND p.item_key = i.item_key WHERE i.set_id = 'mig'", Integer.class)).isEqualTo(1);
        assertThat(jdbc.queryForObject("SELECT COUNT(*) FROM item i JOIN learned l ON l.set_id = i.set_id "
            + "AND l.item_key = i.item_key WHERE i.set_id = 'mig'", Integer.class)).isEqualTo(1);
        assertThat(jdbc.queryForObject("SELECT difficulty FROM item_difficulty d JOIN item i ON i.set_id = d.set_id "
            + "AND i.item_key = d.item_key WHERE i.set_id = 'mig' AND i.ord = 0", Integer.class)).isEqualTo(12);
    }

    @Test
    @DisplayName("[R-90] dopasowanie: ta sama treść, podobna (literówka), zupełnie nowa, zajęty klucz")
    void dopasowaniePytan() {
        List<ItemMatcher.Old> stare = List.of(
            new ItemMatcher.Old("kot→cat", "kot→cat", "kot", "cat"),
            new ItemMatcher.Old("pies→dog", "pies→dog", "pies", "dog"),
            new ItemMatcher.Old("Ile to 7 · 8?→56", "Ile to 7 · 8?→56", "Ile to 7 · 8?", "56"));
        List<ItemMatcher.New> nowe = List.of(
            new ItemMatcher.New("Ile to 7 × 8?→56", "Ile to 7 × 8?", "56"),   // poprawiony znak, ta sama odpowiedź
            new ItemMatcher.New("kot→cat", "kot", "cat"),                        // bez zmian, inna kolejność
            new ItemMatcher.New("Stolica Francji?→Paryż", "Stolica Francji?", "Paryż"));   // zupełnie inne niż „pies”
        assertThat(ItemMatcher.assign(stare, nowe))
            .containsExactly("Ile to 7 · 8?→56", "kot→cat", "Stolica Francji?→Paryż");
        // klucz z treści zajęty przez inne, wcześniej poprawione pytanie → przyrostek
        List<ItemMatcher.Old> zajety = List.of(new ItemMatcher.Old("a→b", "zupełnie coś innego→x", "zupełnie coś innego", "x"));
        assertThat(ItemMatcher.assign(zajety, List.of(new ItemMatcher.New("a→b", "a", "b")))).containsExactly("a→b#2");
    }
}
