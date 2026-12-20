package pl.nauka.zgloszenia;

import org.springframework.http.HttpStatus;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.Instant;
import java.util.List;
import java.util.Map;
import java.util.Set;

/**
 * R-103: zgłoszenia pytań. Uczeń zgłasza pytanie z krótkim powodem; rodzic widzi kolejkę w panelu
 * i oznacza zgłoszenie jako poprawione albo odrzucone.
 */
@Service
public class ZgloszeniaService {

    public static final Set<String> POWODY = Set.of("odpowiedz", "niejasne", "obrazek", "inne");
    public static final Set<String> STANY = Set.of("nowe", "poprawione", "odrzucone");
    static final int MAX_KOMENTARZ = 500;

    public record Nowe(String setId, String itemKey, String powod, String komentarz) {}

    public record Zgloszenie(long id, long uczenId, String uczen, String zestawId, String zestaw, String pytanieId,
                             String pytanie, String odpowiedzi, String powod, String komentarz, String stan,
                             String utworzone, String zamkniete, boolean pytanieIstnieje, int zgloszenPytania) {}

    private final JdbcTemplate jdbc;

    public ZgloszeniaService(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    /** Nowe zgłoszenie; to samo otwarte zgłoszenie ucznia dla pytania nie jest dublowane (zwraca istniejące). */
    @Transactional
    public long zglos(long uczen, Nowe in) {
        if (in == null || blank(in.setId()) || blank(in.itemKey())) throw bad("Brak pytania");
        String powod = in.powod() == null ? "" : in.powod().trim();
        if (!POWODY.contains(powod)) throw bad("Powód: " + String.join(", ", POWODY.stream().sorted().toList()));
        String komentarz = in.komentarz() == null ? "" : in.komentarz().trim();
        if (komentarz.length() > MAX_KOMENTARZ) throw bad("Komentarz: najwyżej " + MAX_KOMENTARZ + " znaków");
        if ("inne".equals(powod) && komentarz.isEmpty()) throw bad("Przy powodzie „inne” napisz, co jest nie tak");

        List<Map<String, Object>> item = jdbc.queryForList(
            "SELECT question, answers FROM item WHERE set_id = ? AND item_key = ?", in.setId(), in.itemKey());
        if (item.isEmpty()) throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Nie ma takiego pytania");

        List<Long> otwarte = jdbc.queryForList(
            "SELECT id FROM question_report WHERE student_id = ? AND set_id = ? AND item_key = ? AND status = 'nowe' AND reason = ?",
            Long.class, uczen, in.setId(), in.itemKey(), powod);
        if (!otwarte.isEmpty()) {
            if (!komentarz.isEmpty()) jdbc.update("UPDATE question_report SET comment = ? WHERE id = ?", komentarz, otwarte.get(0));
            return otwarte.get(0);
        }
        jdbc.update("""
            INSERT INTO question_report(student_id, set_id, item_key, question, answers, reason, comment, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)""",
            uczen, in.setId(), in.itemKey(), item.get(0).get("question"), item.get(0).get("answers"), powod, komentarz,
            Instant.now().toString());
        return jdbc.queryForObject("SELECT last_insert_rowid()", Long.class);
    }

    /** Lista dla rodzica: stan = nowe | poprawione | odrzucone | wszystkie; najnowsze pierwsze. */
    public List<Zgloszenie> lista(String stan) {
        String s = stan == null || stan.isBlank() ? "nowe" : stan;
        if (!"wszystkie".equals(s) && !STANY.contains(s)) throw bad("Stan: nowe, poprawione, odrzucone albo wszystkie");
        return jdbc.query("""
            SELECT r.id, r.student_id, COALESCE(st.name, '?') AS uczen, r.set_id, COALESCE(s.name, r.set_id) AS zestaw,
                   r.item_key, COALESCE(i.question, r.question) AS pytanie, COALESCE(i.answers, r.answers) AS odpowiedzi,
                   r.reason, r.comment, r.status, r.created_at, r.resolved_at, i.item_key IS NOT NULL AS istnieje,
                   (SELECT COUNT(*) FROM question_report x WHERE x.set_id = r.set_id AND x.item_key = r.item_key AND x.status = 'nowe') AS ile
            FROM question_report r
            LEFT JOIN student st ON st.id = r.student_id
            LEFT JOIN item_set s ON s.id = r.set_id
            LEFT JOIN item i ON i.set_id = r.set_id AND i.item_key = r.item_key
            WHERE (? = 'wszystkie' OR r.status = ?)
            ORDER BY r.created_at DESC, r.id DESC""",
            (rs, n) -> new Zgloszenie(rs.getLong("id"), rs.getLong("student_id"), rs.getString("uczen"), rs.getString("set_id"),
                rs.getString("zestaw"), rs.getString("item_key"), rs.getString("pytanie"), rs.getString("odpowiedzi"),
                rs.getString("reason"), rs.getString("comment"), rs.getString("status"), rs.getString("created_at"),
                rs.getString("resolved_at"), rs.getBoolean("istnieje"), rs.getInt("ile")),
            s, s);
    }

    /** Liczba otwartych zgłoszeń (znaczek w panelu). */
    public int otwarte() {
        Integer n = jdbc.queryForObject("SELECT COUNT(*) FROM question_report WHERE status = 'nowe'", Integer.class);
        return n == null ? 0 : n;
    }

    /** Rodzic zmienia stan: poprawione / odrzucone, albo z powrotem nowe. */
    public void ustawStan(long id, String stan) {
        if (stan == null || !STANY.contains(stan)) throw bad("Stan: nowe, poprawione albo odrzucone");
        int n = jdbc.update("UPDATE question_report SET status = ?, resolved_at = ? WHERE id = ?",
            stan, "nowe".equals(stan) ? null : Instant.now().toString(), id);
        if (n == 0) throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Nie ma zgłoszenia " + id);
    }

    private static boolean blank(String s) {
        return s == null || s.isBlank();
    }

    private static ResponseStatusException bad(String msg) {
        return new ResponseStatusException(HttpStatus.BAD_REQUEST, msg);
    }
}
