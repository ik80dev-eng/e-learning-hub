package pl.nauka.app;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

/**
 * Uczniowie (R-51). Urządzenie wysyła wybranego ucznia w nagłówku X-Student; bez nagłówka — uczeń 1
 * (zgodność ze starszą wersją aplikacji i z odpowiedziami zapisanymi offline przed aktualizacją).
 */
@Service
public class StudentService {

    public static final String HEADER = "X-Student";
    public static final long FIRST = 1;
    public static final String DEFAULT_NAME = "Uczeń";
    public static final int MAX_STUDENTS = 20;

    /** theme: wygląd aplikacji ucznia (R-79) — „klocki” (motyw klocki i bloki, R-72) albo „zwykly”; pin: wejście wymaga PIN-u (R-91). */
    public record Student(long id, String name, boolean named, String theme, boolean pin) {}

    public static final String THEME_KLOCKI = "klocki", THEME_ZWYKLY = "zwykly";

    private final JdbcTemplate jdbc;
    private final StudentPins pins;

    public StudentService(JdbcTemplate jdbc, StudentPins pins) {
        this.jdbc = jdbc;
        this.pins = pins;
    }

    public List<Student> list() {
        return jdbc.query("SELECT id, name, theme, COALESCE(pin_hash, '') <> '' FROM student ORDER BY name COLLATE NOCASE, id",
            (rs, n) -> new Student(rs.getLong(1), rs.getString(2), !DEFAULT_NAME.equals(rs.getString(2)), rs.getString(3), rs.getBoolean(4)));
    }

    public boolean exists(long id) {
        Integer n = jdbc.queryForObject("SELECT COUNT(*) FROM student WHERE id = ?", Integer.class, id);
        return n != null && n > 0;
    }

    /**
     * Uczeń z nagłówka; nieznany → 404, żeby aplikacja pokazała wybór ucznia.
     * R-91: uczeń z PIN-em wymaga ważnego tokenu ucznia (X-Student-Token) — inaczej 401 i aplikacja prosi o PIN.
     */
    public long require(Long header) {
        long id = header == null ? FIRST : header;
        if (!exists(id)) throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Nie ma ucznia " + id + " — wybierz ucznia na ekranie startowym");
        checkAccess(id);
        return id;
    }

    /** R-91: dostęp do danych ucznia z PIN-em — token tego ucznia albo zalogowany rodzic. */
    public void checkAccess(long id) {
        if (!pins.hasPin(id) || isAdmin()) return;
        ServletRequestAttributes attrs = (ServletRequestAttributes) RequestContextHolder.getRequestAttributes();
        if (attrs == null) return;   // wywołanie spoza żądania HTTP (start serwera, zadania w tle)
        HttpServletRequest req = attrs.getRequest();
        if (!pins.verify(id, req.getHeader(StudentPins.TOKEN_HEADER))) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Podaj PIN ucznia");
        }
    }

    private static boolean isAdmin() {
        Authentication a = SecurityContextHolder.getContext().getAuthentication();
        return a != null && a.getAuthorities().stream().anyMatch(g -> "ROLE_ADMIN".equals(g.getAuthority()));
    }

    public Student get(long id) {
        return list().stream().filter(s -> s.id() == id).findFirst()
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Nie ma ucznia " + id));
    }

    public static String cleanName(String raw) {
        String name = raw == null ? "" : raw.trim().replaceAll("\\s+", " ");
        if (!name.matches("\\p{L}[\\p{L} .'-]{0,29}")) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Imię: same litery, najwyżej 30 znaków");
        }
        return Character.toUpperCase(name.charAt(0)) + name.substring(1);
    }

    private void unique(String name, long exceptId) {
        Integer n = jdbc.queryForObject("SELECT COUNT(*) FROM student WHERE lower(name) = lower(?) AND id <> ?", Integer.class, name, exceptId);
        if (n != null && n > 0) throw new ResponseStatusException(HttpStatus.CONFLICT, "Uczeń o imieniu " + name + " już jest — wybierz go z listy");
    }

    @Transactional
    public Student create(String rawName) {
        String name = cleanName(rawName);
        Integer count = jdbc.queryForObject("SELECT COUNT(*) FROM student", Integer.class);
        if (count != null && count >= MAX_STUDENTS) throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Najwyżej " + MAX_STUDENTS + " uczniów");
        unique(name, -1);
        jdbc.update("INSERT INTO student(name) VALUES (?)", name);
        Long id = jdbc.queryForObject("SELECT last_insert_rowid()", Long.class);
        return get(id);
    }

    public Student rename(long id, String rawName) {
        get(id);
        checkAccess(id);   // R-91: imienia ucznia z PIN-em nie zmieni ktoś inny
        String name = cleanName(rawName);
        unique(name, id);
        jdbc.update("UPDATE student SET name = ? WHERE id = ?", name, id);
        return get(id);
    }

    /** R-79: wygląd aplikacji dla ucznia — motyw klocki i bloki tylko u tego, kto go lubi. */
    public Student setTheme(long id, String theme) {
        get(id);
        if (!THEME_KLOCKI.equals(theme) && !THEME_ZWYKLY.equals(theme)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Motyw: klocki albo zwykly");
        }
        jdbc.update("UPDATE student SET theme = ? WHERE id = ?", theme, id);
        return get(id);
    }

    /** Usuwa ucznia razem z jego celami, postępem, odpowiedziami i testami. Ostatniego ucznia nie można usunąć. */
    @Transactional
    public void delete(long id) {
        get(id);
        Integer count = jdbc.queryForObject("SELECT COUNT(*) FROM student", Integer.class);
        if (count != null && count <= 1) throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Nie można usunąć jedynego ucznia — zmień mu imię");
        for (String t : List.of("goal", "progress", "answer_event", "learned", "session")) {
            jdbc.update("DELETE FROM " + t + " WHERE student_id = ?", id);
        }
        jdbc.update("DELETE FROM student WHERE id = ?", id);
    }
}
