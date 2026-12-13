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

import java.nio.file.Files;
import java.nio.file.Path;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.user;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/** R-91: PIN ucznia — inny uczeń nie wejdzie na cudze cele, postęp ani testy. */
@SpringBootTest(properties = {
    "nauka.admin.password=test-haslo-123",
    "spring.datasource.url=jdbc:sqlite:target/test-pin-${random.uuid}.db",
    "server.servlet.session.cookie.secure=false",
    "nauka.test.context=pin-ucznia"
})
@AutoConfigureMockMvc
class PinUczniaTest {

    @Autowired
    MockMvc mvc;

    @Autowired
    JdbcTemplate jdbc;

    final ObjectMapper om = new ObjectMapper();

    static MockHttpServletRequestBuilder json(MockHttpServletRequestBuilder b, String body) {
        return b.with(csrf()).contentType(MediaType.APPLICATION_JSON).content(body);
    }

    long nowy(String imie) throws Exception {
        String r = mvc.perform(json(post("/api/students"), "{\"name\":\"" + imie + "\"}")).andExpect(status().isOk())
            .andReturn().getResponse().getContentAsString();
        return om.readTree(r).path("id").asLong();
    }

    @Test
    @DisplayName("[R-91] uczeń z PIN-em: bez tokenu 401, zły PIN 401, dobry PIN → token, z tokenem działa; rodzic bez tokenu")
    void pinChroniUcznia() throws Exception {
        long tata = nowy("Tata");
        // tylko rodzic ustawia PIN
        mvc.perform(json(put("/api/students/" + tata + "/pin"), "{\"pin\":\"2468\"}")).andExpect(status().is3xxRedirection());
        mvc.perform(json(put("/api/students/" + tata + "/pin"), "{\"pin\":\"12\"}").with(user("rodzic").roles("ADMIN")))
            .andExpect(status().isBadRequest());
        mvc.perform(json(put("/api/students/" + tata + "/pin"), "{\"pin\":\"2468\"}").with(user("rodzic").roles("ADMIN")))
            .andExpect(status().isOk()).andExpect(jsonPath("$.pin").value(true));
        mvc.perform(get("/api/students")).andExpect(jsonPath("$[?(@.name=='Tata')].pin").value(true));
        // PIN nie leży jawnie
        assertThat(jdbc.queryForObject("SELECT pin_hash FROM student WHERE id = ?", String.class, tata))
            .startsWith("pbkdf2$").doesNotContain("2468");

        // bez tokenu: cele, imię i odpowiedzi zablokowane
        mvc.perform(get("/api/home").header("X-Student", tata)).andExpect(status().isUnauthorized());
        mvc.perform(json(put("/api/students/" + tata), "{\"name\":\"Hacker\"}")).andExpect(status().isUnauthorized());
        mvc.perform(json(post("/api/events"), "[]").header("X-Student", tata)).andExpect(status().isUnauthorized());

        // zły PIN, dobry PIN
        mvc.perform(json(post("/api/students/" + tata + "/login"), "{\"pin\":\"0000\"}")).andExpect(status().isUnauthorized());
        String r = mvc.perform(json(post("/api/students/" + tata + "/login"), "{\"pin\":\"2468\"}")).andExpect(status().isOk())
            .andReturn().getResponse().getContentAsString();
        String token = om.readTree(r).path("token").asText();
        mvc.perform(get("/api/home").header("X-Student", tata).header("X-Student-Token", token)).andExpect(status().isOk());
        // token jednego ucznia nie otwiera innego (z PIN-em)
        long seba = nowy("Seba");
        mvc.perform(json(put("/api/students/" + seba + "/pin"), "{\"pin\":\"1357\"}").with(user("rodzic").roles("ADMIN")))
            .andExpect(status().isOk());
        mvc.perform(get("/api/home").header("X-Student", seba).header("X-Student-Token", token)).andExpect(status().isUnauthorized());
        // podrobiony podpis
        mvc.perform(get("/api/home").header("X-Student", tata).header("X-Student-Token", token.substring(0, token.lastIndexOf('.') + 1) + "AAAA"))
            .andExpect(status().isUnauthorized());
        // rodzic zalogowany w panelu nie potrzebuje tokenu
        mvc.perform(get("/api/home").header("X-Student", tata).with(user("rodzic").roles("ADMIN"))).andExpect(status().isOk());
        // uczeń bez PIN-u jak dotąd
        long ola = nowy("Ola");
        mvc.perform(get("/api/home").header("X-Student", ola)).andExpect(status().isOk());
        // usunięcie PIN-u
        mvc.perform(json(put("/api/students/" + seba + "/pin"), "{\"pin\":null}").with(user("rodzic").roles("ADMIN")))
            .andExpect(jsonPath("$.pin").value(false));
        mvc.perform(get("/api/home").header("X-Student", seba)).andExpect(status().isOk());
    }

    @Test
    @DisplayName("[R-91] po 5 złych PIN-ach przerwa (429); kopia bazy do apki nie zawiera sekretu tokenów")
    void blokadaIKopiaBazy() throws Exception {
        long u = nowy("Kuba");
        mvc.perform(json(put("/api/students/" + u + "/pin"), "{\"pin\":\"9999\"}").with(user("rodzic").roles("ADMIN")))
            .andExpect(status().isOk());
        for (int i = 0; i < 4; i++) {
            mvc.perform(json(post("/api/students/" + u + "/login"), "{\"pin\":\"1111\"}")).andExpect(status().isUnauthorized());
        }
        mvc.perform(json(post("/api/students/" + u + "/login"), "{\"pin\":\"1111\"}")).andExpect(status().isTooManyRequests());
        mvc.perform(json(post("/api/students/" + u + "/login"), "{\"pin\":\"9999\"}")).andExpect(status().isTooManyRequests());
        // uczeń bez PIN-u też dostaje token — sekret tokenów powstaje w bazie serwera
        long ewa = nowy("Ewa");
        mvc.perform(json(post("/api/students/" + ewa + "/login"), "{}")).andExpect(status().isOk()).andExpect(jsonPath("$.token").isNotEmpty());
        assertThat(jdbc.queryForObject("SELECT COUNT(*) FROM app_secret", Integer.class)).isEqualTo(1);

        byte[] kopia = mvc.perform(get("/api/baza").with(user("rodzic").roles("ADMIN"))).andExpect(status().isOk())
            .andReturn().getResponse().getContentAsByteArray();
        Path f = Files.createTempFile("kopia", ".db");
        Files.write(f, kopia);
        try (Connection c = DriverManager.getConnection("jdbc:sqlite:" + f); ResultSet rs = c.createStatement()
            .executeQuery("SELECT (SELECT COUNT(*) FROM app_secret), (SELECT COUNT(*) FROM student WHERE pin_hash LIKE 'pbkdf2$%')")) {
            rs.next();
            assertThat(rs.getInt(1)).isZero();
            assertThat(rs.getInt(2)).isEqualTo(1);   // skrót PIN-u jedzie do apki — sprawdza go bez serwera
        } finally {
            Files.deleteIfExists(f);
        }
    }
}
