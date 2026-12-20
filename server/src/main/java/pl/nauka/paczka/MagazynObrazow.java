package pl.nauka.paczka;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.HexFormat;
import java.util.Locale;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * R-97: magazyn obrazków z paczek materiału. Plik nazwany skrótem SHA-256 treści, więc identyczny obrazek jest
 * zapisany raz i nigdy się nie zmienia (cache „na zawsze”). Leży w IMAGES_DIR/sha256/ab/abcd….svg i jest
 * dostępny pod /obrazy/sha256/ab/abcd….svg — znacznik w pytaniu: {@code [obraz sha256/ab/abcd….svg]}.
 */
@Component
public class MagazynObrazow {

    public static final long MAX_BYTES = 3L * 1024 * 1024;
    static final String ROZSZERZENIA = "png|jpg|gif|webp|svg";
    /** Odwołanie w paczce: sha256:&lt;hex&gt;.&lt;rozszerzenie&gt;. */
    public static final Pattern ODWOLANIE = Pattern.compile("sha256:([0-9a-f]{64})\\.(" + ROZSZERZENIA + ")");
    /** Ścieżka w magazynie: sha256/ab/&lt;hex&gt;.&lt;rozszerzenie&gt;. */
    public static final Pattern SCIEZKA = Pattern.compile("sha256/([0-9a-f]{2})/([0-9a-f]{64})\\.(" + ROZSZERZENIA + ")");

    private static final Pattern SVG_ZAKAZANE = Pattern.compile(
        "<script|<foreignobject|\\son[a-z]+\\s*=|javascript:|<iframe|<embed|<object|"
            + "(?:xlink:)?href\\s*=\\s*[\"']\\s*(?!#|data:image/)[^\"']*[\"']",
        Pattern.CASE_INSENSITIVE);

    private final Path dir;

    public MagazynObrazow(@Value("${nauka.images.dir}") String imagesDir) {
        this.dir = Path.of(imagesDir).toAbsolutePath().normalize();
    }

    /** „sha256/ab/abcd….svg” dla skrótu i rozszerzenia. */
    public static String sciezka(String hex, String ext) {
        return "sha256/" + hex.substring(0, 2) + "/" + hex + "." + ext;
    }

    /** sha256/ab/abcd….svg → sha256:abcd….svg; null, gdy to nie ścieżka magazynu. */
    public static String odwolanie(String sciezka) {
        Matcher m = SCIEZKA.matcher(sciezka);
        if (!m.matches() || !m.group(2).startsWith(m.group(1))) return null;
        return "sha256:" + m.group(2) + "." + m.group(3);
    }

    public static String sha256(byte[] dane) {
        try {
            return HexFormat.of().formatHex(MessageDigest.getInstance("SHA-256").digest(dane));
        } catch (NoSuchAlgorithmException e) {
            throw new IllegalStateException(e);
        }
    }

    public boolean istnieje(String hex, String ext) {
        return Files.isRegularFile(dir.resolve(sciezka(hex, ext)));
    }

    public byte[] czytaj(String hex, String ext) throws IOException {
        return Files.readAllBytes(dir.resolve(sciezka(hex, ext)));
    }

    /**
     * Zapis obrazka (bez nadpisywania — ten sam skrót to ten sam plik).
     * @return true, gdy plik był nowy
     */
    public boolean zapisz(byte[] dane, String ext) throws IOException {
        String blad = sprawdz(dane, ext);
        if (blad != null) throw new IllegalArgumentException(blad);
        String hex = sha256(dane);
        Path cel = dir.resolve(sciezka(hex, ext)).normalize();
        if (!cel.startsWith(dir)) throw new IllegalArgumentException("Zła ścieżka obrazka");
        if (Files.isRegularFile(cel)) return false;
        Files.createDirectories(cel.getParent());
        Path tmp = Files.createTempFile(cel.getParent(), ".nowy-", ".tmp");
        try {
            Files.write(tmp, dane);
            Files.move(tmp, cel, StandardCopyOption.ATOMIC_MOVE);
        } finally {
            Files.deleteIfExists(tmp);
        }
        return true;
    }

    /** Sprawdzenie treści obrazka: rozmiar, sygnatura pliku; SVG bez skryptów i odwołań na zewnątrz. Null = dobrze. */
    public static String sprawdz(byte[] dane, String ext) {
        if (dane == null || dane.length == 0) return "pusty plik";
        if (dane.length > MAX_BYTES) return "plik większy niż 3 MB";
        return switch (ext.toLowerCase(Locale.ROOT)) {
            case "png" -> zaczynaSie(dane, new byte[]{(byte) 0x89, 'P', 'N', 'G'}) ? null : "to nie jest plik PNG";
            case "jpg" -> zaczynaSie(dane, new byte[]{(byte) 0xFF, (byte) 0xD8, (byte) 0xFF}) ? null : "to nie jest plik JPG";
            case "gif" -> zaczynaSie(dane, new byte[]{'G', 'I', 'F', '8'}) ? null : "to nie jest plik GIF";
            case "webp" -> zaczynaSie(dane, new byte[]{'R', 'I', 'F', 'F'}) && dane.length >= 12
                && dane[8] == 'W' && dane[9] == 'E' && dane[10] == 'B' && dane[11] == 'P' ? null : "to nie jest plik WEBP";
            case "svg" -> sprawdzSvg(new String(dane, StandardCharsets.UTF_8));
            default -> "niedozwolony typ pliku";
        };
    }

    static String sprawdzSvg(String svg) {
        if (!svg.toLowerCase(Locale.ROOT).contains("<svg")) return "to nie jest plik SVG";
        Matcher m = SVG_ZAKAZANE.matcher(svg);
        if (m.find()) return "SVG zawiera niedozwolony element: " + m.group().strip();
        return null;
    }

    private static boolean zaczynaSie(byte[] dane, byte[] sygnatura) {
        if (dane.length < sygnatura.length) return false;
        for (int i = 0; i < sygnatura.length; i++) if (dane[i] != sygnatura[i]) return false;
        return true;
    }
}
