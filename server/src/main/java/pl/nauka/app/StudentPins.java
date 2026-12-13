package pl.nauka.app;

import org.springframework.http.HttpStatus;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import javax.crypto.Mac;
import javax.crypto.SecretKeyFactory;
import javax.crypto.spec.PBEKeySpec;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;
import java.security.GeneralSecurityException;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.time.Clock;
import java.time.Duration;
import java.util.Base64;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

/**
 * R-91: PIN ucznia. Rodzic ustawia PIN w panelu; urządzenie wybiera ucznia z PIN-em dopiero po jego wpisaniu i dostaje
 * token ucznia (nagłówek X-Student-Token), ważny {@value #DNI} dni — dziecko nie wpisuje PIN-u przy każdej lekcji,
 * ale nie wejdzie na innego ucznia. Uczeń bez PIN-u działa jak dotąd.
 *
 * <p>Skrót PIN-u: PBKDF2-HMAC-SHA256, format {@code pbkdf2$iteracje$sól$skrót} (Base64) — ten sam sprawdza apka na
 * Androidzie bez serwera. Token: {@code id.ważnyDo.HMAC} z sekretem z tabeli app_secret.
 * Po {@value #PROB} złych PIN-ach przerwa 30 s, potem dłuższa (do 15 min), osobno dla każdego ucznia.
 */
@Service
public class StudentPins {

    public static final String TOKEN_HEADER = "X-Student-Token";
    static final int DNI = 180;
    static final int PROB = 5;
    private static final int ITER = 20_000;
    private static final Base64.Encoder B64 = Base64.getUrlEncoder().withoutPadding();
    private static final Base64.Decoder D64 = Base64.getUrlDecoder();

    private record Proby(int zle, int serie, long blokadaDo) {}

    private final JdbcTemplate jdbc;
    private final Map<Long, Proby> proby = new ConcurrentHashMap<>();
    private final SecureRandom random = new SecureRandom();
    Clock clock = Clock.systemUTC();
    private volatile byte[] sekret;

    public StudentPins(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    public static boolean valid(String pin) {
        return pin != null && pin.matches("\\d{4,8}");
    }

    public boolean hasPin(long id) {
        List<String> h = jdbc.queryForList("SELECT pin_hash FROM student WHERE id = ?", String.class, id);
        return !h.isEmpty() && h.get(0) != null && !h.get(0).isBlank();
    }

    /** Rodzic: ustawia PIN (4–8 cyfr) albo usuwa (null). */
    public void set(long id, String pin) {
        if (pin == null) {
            jdbc.update("UPDATE student SET pin_hash = NULL WHERE id = ?", id);
        } else {
            if (!valid(pin)) throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "PIN ucznia: od 4 do 8 cyfr");
            jdbc.update("UPDATE student SET pin_hash = ? WHERE id = ?", hash(pin), id);
        }
        proby.remove(id);
    }

    /** Uczeń wpisuje PIN → token. Zły PIN → 401, za dużo prób → 429. */
    public String login(long id, String pin) {
        long now = clock.millis();
        Proby p = proby.getOrDefault(id, new Proby(0, 0, 0));
        if (now < p.blokadaDo()) {
            throw new ResponseStatusException(HttpStatus.TOO_MANY_REQUESTS,
                "Za dużo złych prób — spróbuj za " + ((p.blokadaDo() - now + 999) / 1000) + " s");
        }
        List<String> h = jdbc.queryForList("SELECT pin_hash FROM student WHERE id = ?", String.class, id);
        if (h.isEmpty()) throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Nie ma ucznia " + id);
        String zapis = h.get(0);
        if (zapis == null || zapis.isBlank() || matches(pin == null ? "" : pin, zapis)) {
            proby.remove(id);
            return token(id);
        }
        int zle = p.zle() + 1;
        if (zle < PROB) {
            proby.put(id, new Proby(zle, p.serie(), 0));
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Zły PIN. Zostało prób: " + (PROB - zle));
        }
        long sekund = Math.min(30L << p.serie(), 900L);
        proby.put(id, new Proby(0, p.serie() + 1, now + sekund * 1000));
        throw new ResponseStatusException(HttpStatus.TOO_MANY_REQUESTS, "Za dużo złych prób — spróbuj za " + sekund + " s");
    }

    /** Czy token pasuje do ucznia i jest ważny. */
    public boolean verify(long id, String token) {
        if (token == null) return false;
        String[] t = token.split("\\.");
        if (t.length != 3) return false;
        try {
            if (Long.parseLong(t[0]) != id || Long.parseLong(t[1]) < clock.millis() / 1000) return false;
        } catch (NumberFormatException e) {
            return false;
        }
        byte[] podpis;
        try {
            podpis = D64.decode(t[2]);
        } catch (IllegalArgumentException e) {
            return false;
        }
        return MessageDigest.isEqual(hmac(t[0] + "." + t[1]), podpis);
    }

    String token(long id) {
        String body = id + "." + (clock.millis() / 1000 + Duration.ofDays(DNI).toSeconds());
        return body + "." + B64.encodeToString(hmac(body));
    }

    private byte[] hmac(String body) {
        try {
            Mac mac = Mac.getInstance("HmacSHA256");
            mac.init(new SecretKeySpec(sekret(), "HmacSHA256"));
            return mac.doFinal(body.getBytes(StandardCharsets.UTF_8));
        } catch (GeneralSecurityException e) {
            throw new IllegalStateException(e);
        }
    }

    private byte[] sekret() {
        byte[] s = sekret;
        if (s != null) return s;
        synchronized (this) {
            if (sekret == null) {
                List<String> v = jdbc.queryForList("SELECT value FROM app_secret WHERE name = 'student-token'", String.class);
                if (v.isEmpty()) {
                    byte[] nowy = new byte[32];
                    random.nextBytes(nowy);
                    jdbc.update("INSERT OR IGNORE INTO app_secret(name, value) VALUES ('student-token', ?)", B64.encodeToString(nowy));
                    v = jdbc.queryForList("SELECT value FROM app_secret WHERE name = 'student-token'", String.class);
                }
                sekret = D64.decode(v.get(0));
            }
            return sekret;
        }
    }

    /** pbkdf2$iteracje$sól$skrót — taki sam liczy apka na Androidzie. */
    String hash(String pin) {
        byte[] sol = new byte[16];
        random.nextBytes(sol);
        return "pbkdf2$" + ITER + "$" + B64.encodeToString(sol) + "$" + B64.encodeToString(pbkdf2(pin, sol, ITER));
    }

    static boolean matches(String pin, String zapis) {
        String[] p = zapis.split("\\$");
        if (p.length != 4 || !"pbkdf2".equals(p[0])) return false;
        try {
            return MessageDigest.isEqual(pbkdf2(pin, D64.decode(p[2]), Integer.parseInt(p[1])), D64.decode(p[3]));
        } catch (IllegalArgumentException e) {
            return false;
        }
    }

    private static byte[] pbkdf2(String pin, byte[] sol, int iter) {
        try {
            return SecretKeyFactory.getInstance("PBKDF2WithHmacSHA256")
                .generateSecret(new PBEKeySpec(pin.toCharArray(), sol, iter, 256)).getEncoded();
        } catch (GeneralSecurityException e) {
            throw new IllegalStateException(e);
        }
    }
}
