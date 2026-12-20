package pl.nauka.paczka;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.SerializationFeature;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.support.TransactionTemplate;
import pl.nauka.material.SetParser;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.time.Instant;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.TreeMap;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.zip.ZipEntry;
import java.util.zip.ZipInputStream;
import java.util.zip.ZipOutputStream;

/**
 * R-96: import paczki materiału (zip: obszary.json, zestawy/*.json, obrazy/&lt;sha256&gt;.&lt;ext&gt;) z podglądem zmian
 * i eksport materiału z bazy do takiej paczki. Pytania dopasowywane wyłącznie po {@code id} (= item_key), więc poprawka
 * treści, kodu czy obrazka nie zeruje postępu. Zestaw o niezmienionym pliku (skrót SHA-256) jest pomijany.
 */
@Service
public class PaczkaService {

    public record ZmianyZestawu(String id, String nazwa, String stan, int pytania,
                                List<String> nowe, List<String> zmienione, List<String> usuniete) {}

    public record Raport(boolean proba, boolean zastosowano, List<ZmianyZestawu> zestawy, int obrazkiNowe, int obrazkiIstniejace,
                         List<Walidator.Uwaga> bledy, List<Walidator.Uwaga> ostrzezenia) {}

    static final String NOWY = "nowy", ZMIENIONY = "zmieniony", BEZ_ZMIAN = "bez zmian";
    static final long MAX_JSON = 10L * 1024 * 1024;
    static final long MAX_RAZEM = 300L * 1024 * 1024;
    static final int MAX_WPISOW = 50_000;

    private static final Pattern WPIS_ZESTAW = Pattern.compile("(?:^|.*/)zestawy/([a-z0-9][a-z0-9-]*)\\.json");
    private static final Pattern WPIS_OBRAZ = Pattern.compile("(?:^|.*/)obrazy/([0-9a-f]{64})\\.(" + MagazynObrazow.ROZSZERZENIA + ")");
    private static final Pattern WPIS_OBSZARY = Pattern.compile("(?:^|.*/)obszary\\.json");
    /** [obraz sha256:hex.ext] w paczce ↔ [obraz sha256/ab/hex.ext] w bazie. */
    private static final Pattern ZNACZNIK_PACZKA = Pattern.compile("\\[obraz sha256:([0-9a-f]{64})\\.(" + MagazynObrazow.ROZSZERZENIA + ")\\]");
    private static final Pattern ZNACZNIK_BAZA = Pattern.compile("\\[obraz (" + MagazynObrazow.SCIEZKA.pattern() + ")\\]");
    private static final TypeReference<List<String>> LISTA = new TypeReference<>() {};

    /** Pytanie w postaci bazy (tabela item). */
    record Wiersz(String id, String question, List<String> answers, List<String> wrong, String hint, boolean reversed, String kod) {}

    /** Zawartość rozpakowanej paczki. */
    record Zawartosc(Format.Obszary obszary, List<Format.Zestaw> zestawy, Map<String, String> skroty,
                     Map<String, byte[]> obrazy, List<Walidator.Uwaga> bledy) {}

    private final JdbcTemplate jdbc;
    private final ObjectMapper mapper;
    private final ObjectMapper pisarz;
    private final MagazynObrazow magazyn;
    private final TransactionTemplate tx;

    public PaczkaService(JdbcTemplate jdbc, ObjectMapper mapper, MagazynObrazow magazyn, TransactionTemplate tx) {
        this.jdbc = jdbc;
        this.mapper = mapper;
        this.pisarz = mapper.copy().setSerializationInclusion(JsonInclude.Include.NON_NULL)
            .enable(SerializationFeature.INDENT_OUTPUT);
        this.magazyn = magazyn;
        this.tx = tx;
    }

    // ---------------------------------------------------------------- import

    public Raport importuj(InputStream zip, boolean proba) throws IOException {
        Zawartosc z = czytaj(zip);
        List<Walidator.Uwaga> bledy = new ArrayList<>(z.bledy());
        Set<String> tematy = new HashSet<>(jdbc.queryForList("SELECT id FROM topic", String.class));
        Set<String> obszary = new HashSet<>(jdbc.queryForList("SELECT id FROM area", String.class));
        if (z.obszary() != null) {
            if (z.obszary().obszary() != null) z.obszary().obszary().forEach(o -> obszary.add(o.id()));
            if (z.obszary().tematy() != null) {
                for (Format.Temat t : z.obszary().tematy()) {
                    if (t.id() == null || !Walidator.ID_ZESTAWU.matcher(t.id()).matches()) {
                        bledy.add(new Walidator.Uwaga(null, null, "zły identyfikator tematu: " + t.id()));
                    } else if (t.obszar() == null || !obszary.contains(t.obszar())) {
                        bledy.add(new Walidator.Uwaga(null, null, "temat " + t.id() + ": nieznany obszar " + t.obszar()));
                    } else {
                        tematy.add(t.id());
                    }
                }
            }
        }
        Walidator.Wynik w = Walidator.sprawdz(z.zestawy(), tematy, ref -> z.obrazy().containsKey(ref) || istniejeWMagazynie(ref));
        bledy.addAll(w.bledy());
        List<Walidator.Uwaga> ostrz = new ArrayList<>(w.ostrzezenia());

        List<ZmianyZestawu> zmiany = new ArrayList<>();
        for (Format.Zestaw zestaw : z.zestawy()) {
            zmiany.add(porownaj(zestaw, z.skroty().get(zestaw.id()), ostrz));
        }
        int obrazkiNowe = 0, obrazkiIstniejace = 0;
        for (String ref : z.obrazy().keySet()) {
            if (istniejeWMagazynie(ref)) obrazkiIstniejace++;
            else obrazkiNowe++;
        }
        boolean zastosuj = !proba && bledy.isEmpty();
        if (zastosuj) zastosuj(z, zmiany);
        return new Raport(proba, zastosuj, zmiany, obrazkiNowe, obrazkiIstniejace, bledy, ostrz);
    }

    private boolean istniejeWMagazynie(String ref) {
        int dot = ref.lastIndexOf('.');
        return magazyn.istnieje(ref.substring(0, dot), ref.substring(dot + 1));
    }

    /** Zmiany zestawu względem bazy — po identyfikatorach pytań. */
    private ZmianyZestawu porownaj(Format.Zestaw zestaw, String skrot, List<Walidator.Uwaga> ostrz) {
        List<Wiersz> nowe = wiersze(zestaw);
        List<Map<String, Object>> rekord = jdbc.queryForList(
            "SELECT name, topic_id, content_hash, source_text, seed_text FROM item_set WHERE id = ?", zestaw.id());
        if (rekord.isEmpty()) {
            return new ZmianyZestawu(zestaw.id(), zestaw.nazwa(), NOWY, nowe.size(), nowe.stream().map(Wiersz::id).toList(), List.of(), List.of());
        }
        Map<String, Object> r = rekord.get(0);
        Object source = r.get("source_text");
        if (source != null && !Objects.equals(source, r.get("seed_text"))) {
            ostrz.add(new Walidator.Uwaga(zestaw.id(), null, "zestaw był zmieniany w panelu rodzica — paczka zastąpi te zmiany"));
        }
        Map<String, Wiersz> stare = new LinkedHashMap<>();
        wierszeZBazy(zestaw.id()).forEach(x -> stare.put(x.id(), x));
        List<String> dodane = new ArrayList<>(), zmienione = new ArrayList<>();
        Set<String> obecne = new HashSet<>();
        for (Wiersz n : nowe) {
            obecne.add(n.id());
            Wiersz s = stare.get(n.id());
            if (s == null) dodane.add(n.id());
            else if (!s.equals(n)) zmienione.add(n.id());
        }
        List<String> usuniete = stare.keySet().stream().filter(id -> !obecne.contains(id)).toList();
        boolean bezZmian = dodane.isEmpty() && zmienione.isEmpty() && usuniete.isEmpty()
            && Objects.equals(r.get("name"), zestaw.nazwa()) && Objects.equals(r.get("topic_id"), zestaw.temat())
            && kolejnoscPytan(zestaw.id()).equals(nowe.stream().map(Wiersz::id).toList());
        String stan = bezZmian ? BEZ_ZMIAN : ZMIENIONY;
        if (skrot != null && skrot.equals(r.get("content_hash"))) stan = BEZ_ZMIAN;
        return new ZmianyZestawu(zestaw.id(), zestaw.nazwa(), stan, nowe.size(), dodane, zmienione, usuniete);
    }

    private List<String> kolejnoscPytan(String setId) {
        return jdbc.queryForList("SELECT item_key FROM item WHERE set_id = ? ORDER BY ord", String.class, setId);
    }

    private void zastosuj(Zawartosc z, List<ZmianyZestawu> zmiany) throws IOException {
        // obrazki najpierw: zapis po skrócie jest idempotentny, więc nieudany import niczego nie psuje
        for (Map.Entry<String, byte[]> e : z.obrazy().entrySet()) {
            magazyn.zapisz(e.getValue(), e.getKey().substring(e.getKey().lastIndexOf('.') + 1));
        }
        Map<String, ZmianyZestawu> wgId = new HashMap<>();
        zmiany.forEach(x -> wgId.put(x.id(), x));
        tx.executeWithoutResult(status -> {
            if (z.obszary() != null) zapiszObszary(z.obszary());
            for (Format.Zestaw zestaw : z.zestawy()) {
                ZmianyZestawu zm = wgId.get(zestaw.id());
                String skrot = z.skroty().get(zestaw.id());
                if (BEZ_ZMIAN.equals(zm.stan())) {
                    jdbc.update("UPDATE item_set SET content_hash = ? WHERE id = ?", skrot, zestaw.id());
                    continue;
                }
                zapiszZestaw(zestaw, skrot, zm.usuniete());
            }
        });
    }

    private void zapiszObszary(Format.Obszary o) {
        if (o.obszary() != null) {
            for (Format.Obszar a : o.obszary()) {
                jdbc.update("INSERT INTO area(id, name, sort) VALUES (?, ?, (SELECT COALESCE(MAX(sort), -1) + 1 FROM area)) "
                    + "ON CONFLICT(id) DO UPDATE SET name = excluded.name", a.id(), a.nazwa());
            }
        }
        if (o.tematy() != null) {
            for (Format.Temat t : o.tematy()) {
                jdbc.update("INSERT INTO topic(id, area_id, name, app, sort) VALUES (?, ?, ?, ?, (SELECT COALESCE(MAX(sort), -1) + 1 FROM topic)) "
                        + "ON CONFLICT(id) DO UPDATE SET area_id = excluded.area_id, name = excluded.name, app = excluded.app",
                    t.id(), t.obszar(), t.nazwa(), t.app() == null || t.app().isBlank() ? "cwicz" : t.app());
            }
        }
    }

    private void zapiszZestaw(Format.Zestaw zestaw, String skrot, List<String> usuniete) {
        String teraz = Instant.now().toString();
        // source_text = NULL: zestaw z paczki edytuje się kolejną paczką, nie w panelu; seed_text = NULL, żeby materiał
        // startowy (R-75) go nie nadpisał
        jdbc.update("INSERT INTO item_set(id, topic_id, name, reverse, source_text, version, sort, updated_at, seed_text, content_hash) "
                + "VALUES (?, ?, ?, 0, NULL, 1, COALESCE(?, (SELECT COALESCE(MAX(sort), -1) + 1 FROM item_set)), ?, NULL, ?) "
                + "ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, name = excluded.name, reverse = 0, source_text = NULL, "
                + "seed_text = NULL, version = item_set.version + 1, updated_at = excluded.updated_at, content_hash = excluded.content_hash, "
                + "sort = COALESCE(?, item_set.sort)",
            zestaw.id(), zestaw.temat(), zestaw.nazwa(), zestaw.kolejnosc(), teraz, skrot, zestaw.kolejnosc());
        for (String id : usuniete) {
            jdbc.update("DELETE FROM item_difficulty WHERE set_id = ? AND item_key = ?", zestaw.id(), id);
        }
        jdbc.update("DELETE FROM item WHERE set_id = ?", zestaw.id());
        List<Wiersz> wiersze = wiersze(zestaw);
        for (int ord = 0; ord < wiersze.size(); ord++) {
            Wiersz w = wiersze.get(ord);
            jdbc.update("INSERT INTO item(set_id, item_key, content_key, ord, question, answers, wrong, hint, reversed, kod) "
                    + "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
                zestaw.id(), w.id(), SetParser.key(w.question(), w.answers().get(0)), ord, w.question(),
                json(w.answers()), json(w.wrong()), w.hint(), w.reversed() ? 1 : 0, w.kod());
        }
        for (Format.Pytanie p : zestaw.pytania()) {
            if (p.trudnosc() != null) {
                jdbc.update("INSERT INTO item_difficulty(set_id, item_key, difficulty) VALUES (?, ?, ?) "
                    + "ON CONFLICT(set_id, item_key) DO UPDATE SET difficulty = excluded.difficulty", zestaw.id(), p.id(), p.trudnosc());
            }
        }
    }

    /** Pytania zestawu w postaci bazy: znaczniki obrazków z paczki zamienione na ścieżki magazynu. */
    private List<Wiersz> wiersze(Format.Zestaw zestaw) {
        List<Wiersz> out = new ArrayList<>();
        if (zestaw.pytania() == null) return out;
        for (Format.Pytanie p : zestaw.pytania()) {
            out.add(new Wiersz(p.id(), doBazy(p.tresc()), p.odpowiedzi(), p.bledne() == null ? List.of() : p.bledne(),
                doBazy(p.wyjasnienie() == null ? "" : p.wyjasnienie()), Boolean.TRUE.equals(p.odwrotne()),
                p.kod() == null ? null : json(p.kod())));
        }
        return out;
    }

    private List<Wiersz> wierszeZBazy(String setId) {
        return jdbc.query("SELECT item_key, question, answers, wrong, hint, reversed, kod FROM item WHERE set_id = ? ORDER BY ord",
            (rs, n) -> new Wiersz(rs.getString(1), rs.getString(2), lista(rs.getString(3)), lista(rs.getString(4)),
                rs.getString(5) == null ? "" : rs.getString(5), rs.getInt(6) == 1, rs.getString(7)),
            setId);
    }

    static String doBazy(String tekst) {
        if (tekst == null) return null;
        return ZNACZNIK_PACZKA.matcher(tekst).replaceAll(m -> Matcher.quoteReplacement(
            "[obraz " + MagazynObrazow.sciezka(m.group(1), m.group(2)) + "]"));
    }

    static String doPaczki(String tekst, Set<String> uzyte) {
        if (tekst == null) return null;
        return ZNACZNIK_BAZA.matcher(tekst).replaceAll(m -> {
            String ref = MagazynObrazow.odwolanie(m.group(1));
            if (ref == null) return Matcher.quoteReplacement(m.group());
            uzyte.add(ref.substring("sha256:".length()));
            return Matcher.quoteReplacement("[obraz " + ref + "]");
        });
    }

    /** Rozpakowanie paczki z limitami (liczba wpisów, rozmiary) i bez ścieżek wychodzących poza paczkę. */
    Zawartosc czytaj(InputStream in) throws IOException {
        List<Walidator.Uwaga> bledy = new ArrayList<>();
        Format.Obszary obszary = null;
        Map<String, Format.Zestaw> zestawy = new TreeMap<>();
        Map<String, String> skroty = new HashMap<>();
        Map<String, byte[]> obrazy = new TreeMap<>();
        long razem = 0;
        int wpisy = 0;
        try (ZipInputStream zip = new ZipInputStream(in)) {
            ZipEntry e;
            while ((e = zip.getNextEntry()) != null) {
                if (++wpisy > MAX_WPISOW) throw new IllegalArgumentException("Za dużo plików w paczce (ponad " + MAX_WPISOW + ")");
                String nazwa = e.getName().replace('\\', '/');
                if (e.isDirectory() || nazwa.startsWith("__MACOSX/")) continue;
                if (nazwa.startsWith("/") || nazwa.contains("../") || nazwa.contains(":")) {
                    bledy.add(new Walidator.Uwaga(null, null, "niedozwolona ścieżka w paczce: " + nazwa));
                    continue;
                }
                Matcher mz = WPIS_ZESTAW.matcher(nazwa), mo = WPIS_OBRAZ.matcher(nazwa);
                boolean jestObszary = WPIS_OBSZARY.matcher(nazwa).matches();
                if (!mz.matches() && !mo.matches() && !jestObszary) {
                    if (!nazwa.endsWith("README.md") && !nazwa.contains("/.") && !nazwa.startsWith(".")) {
                        bledy.add(new Walidator.Uwaga(null, null, "nieznany plik w paczce: " + nazwa));
                    }
                    continue;
                }
                long limit = mo.matches() ? MagazynObrazow.MAX_BYTES : MAX_JSON;
                byte[] dane = zip.readNBytes((int) limit + 1);
                if (dane.length > limit) {
                    bledy.add(new Walidator.Uwaga(null, null, "plik za duży: " + nazwa));
                    continue;
                }
                razem += dane.length;
                if (razem > MAX_RAZEM) throw new IllegalArgumentException("Paczka po rozpakowaniu większa niż 300 MB");
                if (mo.matches()) {
                    String hex = mo.group(1), ext = mo.group(2);
                    String blad = MagazynObrazow.sprawdz(dane, ext);
                    if (!MagazynObrazow.sha256(dane).equals(hex)) bledy.add(new Walidator.Uwaga(null, null, "skrót nie zgadza się z treścią: " + nazwa));
                    else if (blad != null) bledy.add(new Walidator.Uwaga(null, null, nazwa + ": " + blad));
                    else obrazy.put(hex + "." + ext, dane);
                } else if (jestObszary) {
                    try {
                        obszary = mapper.readValue(dane, Format.Obszary.class);
                    } catch (IOException ex) {
                        bledy.add(new Walidator.Uwaga(null, null, "obszary.json: zły JSON (" + krotko(ex) + ")"));
                    }
                } else {
                    String plikId = mz.group(1);
                    try {
                        Format.Zestaw z = mapper.readValue(dane, Format.Zestaw.class);
                        if (!plikId.equals(z.id())) bledy.add(new Walidator.Uwaga(plikId, null, "nazwa pliku inna niż id zestawu: " + z.id()));
                        else if (zestawy.containsKey(plikId)) bledy.add(new Walidator.Uwaga(plikId, null, "zestaw powtórzony w paczce"));
                        else {
                            zestawy.put(plikId, z);
                            skroty.put(plikId, MagazynObrazow.sha256(dane));
                        }
                    } catch (IOException ex) {
                        bledy.add(new Walidator.Uwaga(plikId, null, "zły JSON (" + krotko(ex) + ")"));
                    }
                }
            }
        }
        if (zestawy.isEmpty() && obszary == null && bledy.isEmpty()) bledy.add(new Walidator.Uwaga(null, null, "paczka nie zawiera zestawów"));
        return new Zawartosc(obszary, new ArrayList<>(zestawy.values()), skroty, obrazy, bledy);
    }

    private static String krotko(Exception e) {
        String m = e.getMessage() == null ? e.getClass().getSimpleName() : e.getMessage();
        int nl = m.indexOf('\n');
        return nl > 0 ? m.substring(0, nl) : m;
    }

    // ---------------------------------------------------------------- eksport

    /** Cały materiał z bazy jako paczka w formacie kanonicznym (identyfikatory pytań = obecne item_key). */
    public byte[] eksport() throws IOException {
        ByteArrayOutputStream bajty = new ByteArrayOutputStream();
        Set<String> uzyte = new LinkedHashSet<>();
        try (ZipOutputStream zip = new ZipOutputStream(bajty)) {
            List<Format.Obszar> obszary = jdbc.query("SELECT id, name FROM area ORDER BY sort, id",
                (rs, n) -> new Format.Obszar(rs.getString(1), rs.getString(2)));
            List<Format.Temat> tematy = jdbc.query("SELECT id, area_id, name, app FROM topic ORDER BY sort, id",
                (rs, n) -> new Format.Temat(rs.getString(1), rs.getString(2), rs.getString(3), rs.getString(4)));
            wpis(zip, "obszary.json", pisarz.writeValueAsBytes(new Format.Obszary(Format.WERSJA, obszary, tematy)));
            Map<String, Integer> trudnosc = new HashMap<>();
            jdbc.query("SELECT set_id, item_key, difficulty FROM item_difficulty",
                rs -> { trudnosc.put(rs.getString(1) + "\u0000" + rs.getString(2), rs.getInt(3)); });
            List<Map<String, Object>> zestawy = jdbc.queryForList("SELECT id, topic_id, name, sort FROM item_set ORDER BY sort, id");
            for (Map<String, Object> s : zestawy) {
                String id = (String) s.get("id");
                List<Format.Pytanie> pytania = new ArrayList<>();
                for (Wiersz w : wierszeZBazy(id)) {
                    Format.Kod kod = w.kod() == null ? null : mapper.readValue(w.kod(), Format.Kod.class);
                    pytania.add(new Format.Pytanie(w.id(), doPaczki(w.question(), uzyte), w.answers(),
                        w.wrong().isEmpty() ? null : w.wrong(), w.hint().isEmpty() ? null : doPaczki(w.hint(), uzyte), kod,
                        trudnosc.get(id + "\u0000" + w.id()), w.reversed() ? Boolean.TRUE : null));
                }
                Number sort = (Number) s.get("sort");
                wpis(zip, "zestawy/" + id + ".json", pisarz.writeValueAsBytes(new Format.Zestaw(Format.WERSJA, id,
                    (String) s.get("topic_id"), (String) s.get("name"), sort == null ? null : sort.intValue(), pytania)));
            }
            for (String ref : uzyte) {
                int dot = ref.lastIndexOf('.');
                String hex = ref.substring(0, dot), ext = ref.substring(dot + 1);
                if (magazyn.istnieje(hex, ext)) wpis(zip, "obrazy/" + ref, magazyn.czytaj(hex, ext));
            }
        }
        return bajty.toByteArray();
    }

    private static void wpis(ZipOutputStream zip, String nazwa, byte[] dane) throws IOException {
        zip.putNextEntry(new ZipEntry(nazwa));
        zip.write(dane);
        zip.closeEntry();
    }

    private String json(Object o) {
        try {
            return mapper.writeValueAsString(o);
        } catch (IOException e) {
            throw new IllegalStateException(e);
        }
    }

    private List<String> lista(String json) {
        try {
            return json == null ? List.of() : mapper.readValue(json, LISTA);
        } catch (IOException e) {
            return List.of();
        }
    }
}
