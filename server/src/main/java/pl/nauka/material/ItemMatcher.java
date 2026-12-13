package pl.nauka.material;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;

/**
 * R-90: stały identyfikator pytania przy edycji zestawu. Do item_key (identyfikatora) przypięte są postęp, „poznane”,
 * historia odpowiedzi i trudność — dlatego raz nadany nie zmienia się, nawet gdy zmieni się treść pytania.
 *
 * <ol>
 *   <li>Ta sama treść (klucz z treści „pytanie→odpowiedź”) → ten sam identyfikator.</li>
 *   <li>Pozostałe: najbardziej podobne stare pytanie, jeśli podobieństwo ≥ {@value #PROG} (poprawka literówki,
 *       zmieniona odpowiedź przy tym samym pytaniu). Zupełnie nowe pytanie w miejscu starego dostaje nowy identyfikator —
 *       postęp z innego materiału nie przechodzi.</li>
 *   <li>Nowe pytanie: identyfikator = klucz z treści (jak dotąd), z przyrostkiem, gdyby był już zajęty.</li>
 * </ol>
 */
public final class ItemMatcher {

    /** Najmniejsze podobieństwo (0–1), przy którym edycja zachowuje identyfikator pytania. */
    static final double PROG = 0.75;

    /** Pytanie zapisane w bazie. */
    public record Old(String itemKey, String contentKey, String question, String answer) {}

    /** Pytanie po edycji. */
    public record New(String contentKey, String question, String answer) {}

    private ItemMatcher() {}

    /** @return identyfikator dla każdego nowego pytania, w tej samej kolejności */
    public static List<String> assign(List<Old> old, List<New> neu) {
        String[] out = new String[neu.size()];
        Set<String> used = new HashSet<>();
        Map<String, Old> byContent = new LinkedHashMap<>();
        for (Old o : old) byContent.putIfAbsent(o.contentKey(), o);

        // 1. ta sama treść
        for (int i = 0; i < neu.size(); i++) {
            Old o = byContent.get(neu.get(i).contentKey());
            if (o != null && used.add(o.itemKey())) out[i] = o.itemKey();
        }
        // 2. podobne — najpierw pary o największym podobieństwie
        List<double[]> pary = new ArrayList<>();
        for (int i = 0; i < neu.size(); i++) {
            if (out[i] != null) continue;
            for (int j = 0; j < old.size(); j++) {
                if (used.contains(old.get(j).itemKey())) continue;
                double s = similarity(old.get(j), neu.get(i));
                if (s >= PROG) pary.add(new double[]{s, i, j});
            }
        }
        pary.sort((a, b) -> Double.compare(b[0], a[0]));
        for (double[] p : pary) {
            int i = (int) p[1];
            Old o = old.get((int) p[2]);
            if (out[i] == null && !used.contains(o.itemKey())) {
                out[i] = o.itemKey();
                used.add(o.itemKey());
            }
        }
        // 3. nowe pytania: klucz z treści; zajęty (inne, wcześniej edytowane pytanie) → przyrostek
        Set<String> taken = new HashSet<>(used);
        old.forEach(o -> taken.add(o.itemKey()));   // nie oddajemy identyfikatora usuniętego pytania innemu
        Map<String, Integer> next = new HashMap<>();
        for (int i = 0; i < neu.size(); i++) {
            if (out[i] != null) continue;
            String base = neu.get(i).contentKey(), k = base;
            while (taken.contains(k)) k = base + "#" + next.merge(base, 2, (a, b) -> a + 1);
            taken.add(k);
            out[i] = k;
        }
        return List.of(out);
    }

    /** Podobieństwo 0–1: to samo pytanie → 1; ta sama odpowiedź → podobieństwo pytań, podbite; poza tym całości. */
    static double similarity(Old o, New n) {
        String oq = norm(o.question()), nq = norm(n.question()), oa = norm(o.answer()), na = norm(n.answer());
        if (oq.equals(nq)) return 1.0;
        double q = ratio(oq, nq);
        if (oa.equals(na)) return Math.min(1.0, q + 0.15);
        return ratio(oq + " → " + oa, nq + " → " + na);
    }

    private static String norm(String s) {
        return s == null ? "" : s.strip().replaceAll("\\s+", " ").toLowerCase(Locale.ROOT);
    }

    /** 1 − odległość Levenshteina / dłuższy napis. */
    static double ratio(String a, String b) {
        int max = Math.max(a.length(), b.length());
        if (max == 0) return 1.0;
        int[] prev = new int[b.length() + 1], cur = new int[b.length() + 1];
        for (int j = 0; j <= b.length(); j++) prev[j] = j;
        for (int i = 1; i <= a.length(); i++) {
            cur[0] = i;
            for (int j = 1; j <= b.length(); j++) {
                int c = a.charAt(i - 1) == b.charAt(j - 1) ? 0 : 1;
                cur[j] = Math.min(Math.min(cur[j - 1] + 1, prev[j] + 1), prev[j - 1] + c);
            }
            int[] t = prev; prev = cur; cur = t;
        }
        return 1.0 - (double) prev[b.length()] / max;
    }
}
