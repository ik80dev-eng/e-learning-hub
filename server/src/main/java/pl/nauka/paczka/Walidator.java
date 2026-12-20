package pl.nauka.paczka;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.function.Predicate;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * R-98: kontrole jakości zestawów w formacie kanonicznym — te same przy imporcie paczki (R-96) i w CI.
 * Błąd blokuje import; ostrzeżenie tylko informuje.
 */
public final class Walidator {

    public record Uwaga(String zestaw, String pytanie, String opis) {}

    public record Wynik(List<Uwaga> bledy, List<Uwaga> ostrzezenia) {
        public boolean ok() {
            return bledy.isEmpty();
        }
    }

    public static final Pattern ID_ZESTAWU = Pattern.compile("[a-z0-9][a-z0-9-]{0,79}");
    /** Identyfikator w nowym stylu (np. it-pqc-podstawy-07) — musi być unikalny w całym materiale. */
    static final Pattern ID_NOWY = Pattern.compile("[a-z0-9][a-z0-9-]{2,119}");
    /** Znacznik obrazka z paczki w treści: [obraz sha256:&lt;hex&gt;.svg]. */
    static final Pattern ZNACZNIK = Pattern.compile("\\[obraz (sha256:[^\\]]*)\\]");

    /** Poprawna odpowiedź wyróżnia się długością, gdy jest o tyle dłuższa (krotność i znaki) od najdłuższej błędnej. */
    static final double DLUGOSC_KROTNOSC = 1.6;
    static final int DLUGOSC_ZNAKI = 20;

    private Walidator() {}

    /**
     * @param tematy         znane tematy (w bazie i w obszary.json paczki)
     * @param obrazDostepny  czy obrazek „hex.ext” jest w paczce albo w magazynie
     */
    public static Wynik sprawdz(List<Format.Zestaw> zestawy, Set<String> tematy, Predicate<String> obrazDostepny) {
        List<Uwaga> bledy = new ArrayList<>();
        List<Uwaga> ostrz = new ArrayList<>();
        Set<String> idZestawow = new HashSet<>();
        Map<String, String> idNowe = new HashMap<>();
        for (Format.Zestaw z : zestawy) {
            String zid = z.id() == null ? "" : z.id();
            if (z.format() == null || z.format() != Format.WERSJA) bledy.add(new Uwaga(zid, null, "nieznana wersja formatu: " + z.format()));
            if (!ID_ZESTAWU.matcher(zid).matches()) bledy.add(new Uwaga(zid, null, "zły identyfikator zestawu (małe litery, cyfry, „-”)"));
            if (!idZestawow.add(zid)) bledy.add(new Uwaga(zid, null, "zestaw powtórzony w paczce"));
            if (z.temat() == null || !tematy.contains(z.temat())) bledy.add(new Uwaga(zid, null, "nieznany temat: " + z.temat()));
            if (puste(z.nazwa())) bledy.add(new Uwaga(zid, null, "brak nazwy zestawu"));
            if (z.pytania() == null || z.pytania().isEmpty()) {
                bledy.add(new Uwaga(zid, null, "zestaw bez pytań"));
                continue;
            }
            Set<String> idPytan = new HashSet<>();
            for (Format.Pytanie p : z.pytania()) {
                String pid = p.id() == null ? "" : p.id();
                if (puste(pid) || pid.length() > 1000) bledy.add(new Uwaga(zid, pid, "brak identyfikatora pytania albo dłuższy niż 1000 znaków"));
                else if (!idPytan.add(pid)) bledy.add(new Uwaga(zid, pid, "identyfikator pytania powtórzony w zestawie"));
                else if (ID_NOWY.matcher(pid).matches()) {
                    String inny = idNowe.putIfAbsent(pid, zid);
                    if (inny != null && !inny.equals(zid)) bledy.add(new Uwaga(zid, pid, "identyfikator pytania użyty też w zestawie " + inny));
                }
                if (puste(p.tresc())) bledy.add(new Uwaga(zid, pid, "puste pytanie"));
                List<String> odp = p.odpowiedzi() == null ? List.of() : p.odpowiedzi();
                if (odp.isEmpty() || odp.stream().anyMatch(Walidator::puste)) {
                    bledy.add(new Uwaga(zid, pid, "brak odpowiedzi albo pusta odpowiedź"));
                    continue;
                }
                List<String> bledne = p.bledne() == null ? List.of() : p.bledne();
                Set<String> odpNorm = new HashSet<>();
                odp.forEach(o -> odpNorm.add(norm(o)));
                Set<String> bledneNorm = new HashSet<>();
                for (String b : bledne) {
                    if (puste(b)) bledy.add(new Uwaga(zid, pid, "pusta błędna odpowiedź"));
                    else if (odpNorm.contains(norm(b))) bledy.add(new Uwaga(zid, pid, "błędna odpowiedź równa poprawnej: " + b));
                    else if (!bledneNorm.add(norm(b))) bledy.add(new Uwaga(zid, pid, "powtórzona błędna odpowiedź: " + b));
                }
                if (p.trudnosc() != null && (p.trudnosc() < 1 || p.trudnosc() > 100)) bledy.add(new Uwaga(zid, pid, "trudność poza zakresem 1–100"));
                if (p.kod() != null && (puste(p.kod().jezyk()) || puste(p.kod().tekst()))) bledy.add(new Uwaga(zid, pid, "kod bez języka albo bez tekstu"));
                for (String tekst : new String[]{p.tresc(), p.wyjasnienie()}) {
                    if (tekst == null) continue;
                    Matcher m = ZNACZNIK.matcher(tekst);
                    while (m.find()) {
                        Matcher ref = MagazynObrazow.ODWOLANIE.matcher(m.group(1));
                        if (!ref.matches()) bledy.add(new Uwaga(zid, pid, "zły znacznik obrazka: " + m.group()));
                        else if (!obrazDostepny.test(ref.group(1) + "." + ref.group(2))) bledy.add(new Uwaga(zid, pid, "brak obrazka: " + m.group(1)));
                    }
                }
                if (puste(p.wyjasnienie()) && !Boolean.TRUE.equals(p.odwrotne())) ostrz.add(new Uwaga(zid, pid, "brak wyjaśnienia"));
                if (p.trudnosc() == null) ostrz.add(new Uwaga(zid, pid, "brak oceny trudności"));
                String dlugosc = dlugosc(odp.get(0), bledne);
                if (dlugosc != null) ostrz.add(new Uwaga(zid, pid, dlugosc));
            }
        }
        return new Wynik(bledy, ostrz);
    }

    /** Poprawna odpowiedź nie może zdradzać się długością na tle błędnych (przy wyborze z listy). */
    static String dlugosc(String poprawna, List<String> bledne) {
        if (bledne.size() < 2) return null;
        int max = bledne.stream().mapToInt(String::length).max().orElse(0);
        int min = bledne.stream().mapToInt(String::length).min().orElse(0);
        int l = poprawna.length();
        if (l > max * DLUGOSC_KROTNOSC && l - max >= DLUGOSC_ZNAKI) {
            return "poprawna odpowiedź wyraźnie dłuższa od błędnych (" + l + " znaków, błędne do " + max + ")";
        }
        if (min > l * DLUGOSC_KROTNOSC && min - l >= DLUGOSC_ZNAKI) {
            return "poprawna odpowiedź wyraźnie krótsza od błędnych (" + l + " znaków, błędne od " + min + ")";
        }
        return null;
    }

    private static boolean puste(String s) {
        return s == null || s.isBlank();
    }

    private static String norm(String s) {
        return s.strip().replaceAll("\\s+", " ");
    }
}
