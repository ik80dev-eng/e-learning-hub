package pl.nauka;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import pl.nauka.paczka.Format;
import pl.nauka.paczka.Walidator;

import javax.tools.JavaCompiler;
import javax.tools.JavaFileObject;
import javax.tools.SimpleJavaFileObject;
import javax.tools.ToolProvider;
import java.io.IOException;
import java.io.InputStream;
import java.io.StringWriter;
import java.net.URI;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Stream;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * R-98: kontrole jakości materiału w formacie kanonicznym w CI. Sprawdza katalog {@code material/} w repozytorium
 * (zestawy/*.json, obszary.json, obrazy/) tym samym walidatorem co import paczki, a kod oznaczony „kompiluj” kompiluje.
 * Błąd = czerwony test = PR nie przejdzie.
 */
class MaterialKanonTest {

    static final ObjectMapper MAPPER = new ObjectMapper();
    static final Path MATERIAL = Path.of("..", "material");
    static final Path PRZYKLAD = Path.of("src", "test", "resources", "material-przyklad");

    @Test
    @DisplayName("[R-98] materiał w repozytorium (material/) przechodzi kontrole jakości, a kod z pytań się kompiluje")
    void materialWRepo() throws Exception {
        sprawdzKatalog(MATERIAL);
    }

    @Test
    @DisplayName("[R-98] przykładowy zestaw z kodem przechodzi kontrole; zepsuty kod nie przechodzi")
    void przykladIZepsutyKod() throws Exception {
        sprawdzKatalog(PRZYKLAD);
        assertThat(kompiluj("java", "int a = \"tekst\";")).isNotNull();
        assertThat(kompiluj("java", "List<String> l = new ArrayList<>(); l.add(\"x\");")).isNull();
        assertThat(kompiluj("java", "public class Kwadrat extends Prostokat {}\nclass Prostokat {}")).isNull();
    }

    static void sprawdzKatalog(Path dir) throws IOException {
        Path zestawyDir = dir.resolve("zestawy");
        if (!Files.isDirectory(zestawyDir)) return;
        Set<String> tematy = tematyStartowe();
        Path obszary = dir.resolve("obszary.json");
        if (Files.exists(obszary)) {
            Format.Obszary o = MAPPER.readValue(obszary.toFile(), Format.Obszary.class);
            if (o.tematy() != null) o.tematy().forEach(t -> tematy.add(t.id()));
        }
        List<Format.Zestaw> zestawy = new ArrayList<>();
        List<String> bledy = new ArrayList<>();
        try (Stream<Path> pliki = Files.list(zestawyDir)) {
            for (Path p : pliki.filter(f -> f.toString().endsWith(".json")).sorted().toList()) {
                Format.Zestaw z = MAPPER.readValue(p.toFile(), Format.Zestaw.class);
                String nazwa = p.getFileName().toString();
                if (!nazwa.equals(z.id() + ".json")) bledy.add(nazwa + ": nazwa pliku inna niż id zestawu");
                zestawy.add(z);
            }
        }
        Path obrazy = dir.resolve("obrazy");
        Walidator.Wynik w = Walidator.sprawdz(zestawy, tematy, ref -> Files.isRegularFile(obrazy.resolve(ref)));
        w.bledy().forEach(b -> bledy.add(b.zestaw() + " / " + b.pytanie() + ": " + b.opis()));
        for (Format.Zestaw z : zestawy) {
            if (z.pytania() == null) continue;
            for (Format.Pytanie p : z.pytania()) {
                if (p.kod() == null || !Boolean.TRUE.equals(p.kod().kompiluj())) continue;
                String blad = kompiluj(p.kod().jezyk(), p.kod().tekst());
                if (blad != null) bledy.add(z.id() + " / " + p.id() + ": kod się nie kompiluje: " + blad);
            }
        }
        assertThat(bledy).as("błędy materiału w " + dir).isEmpty();
    }

    static Set<String> tematyStartowe() throws IOException {
        Set<String> out = new HashSet<>();
        try (InputStream in = MaterialKanonTest.class.getResourceAsStream("/seed/materials.json")) {
            JsonNode root = MAPPER.readTree(in);
            root.path("topics").forEach(t -> out.add(t.path("id").asText()));
        }
        return out;
    }

    private static final Pattern TYP = Pattern.compile("(?m)^\\s*(?:public\\s+)?(?:final\\s+|abstract\\s+|sealed\\s+)*(?:class|record|interface|enum)\\s+(\\w+)");
    private static final Pattern PUBLICZNY = Pattern.compile("(?m)^\\s*public\\s+(?:final\\s+|abstract\\s+|sealed\\s+)*(?:class|record|interface|enum)\\s+(\\w+)");
    private static final String IMPORTY = "import java.util.*; import java.util.function.*; import java.util.stream.*; "
        + "import java.io.*; import java.nio.file.*; import java.nio.charset.*; import java.time.*; import java.security.*; "
        + "import javax.crypto.*; import javax.crypto.spec.*;\n";

    /** Kompilacja fragmentu Javy: cały plik (z klasą) albo instrukcje opakowane w metodę. Null = kompiluje się. */
    static String kompiluj(String jezyk, String tekst) {
        if (!"java".equalsIgnoreCase(jezyk)) return null;   // inne języki: kontrola później (R-98)
        JavaCompiler javac = ToolProvider.getSystemJavaCompiler();
        if (javac == null) return null;
        String zrodlo, plik;
        Matcher typ = TYP.matcher(tekst);
        if (typ.find()) {
            Matcher pub = PUBLICZNY.matcher(tekst);
            plik = pub.find() ? pub.group(1) : "Fragment";
            zrodlo = (tekst.contains("import ") ? "" : IMPORTY) + tekst;
        } else {
            plik = "Fragment";
            zrodlo = IMPORTY + "class Fragment { void f() throws Exception {\n" + tekst + "\n} }";
        }
        JavaFileObject src = new SimpleJavaFileObject(URI.create("string:///" + plik + ".java"), JavaFileObject.Kind.SOURCE) {
            @Override
            public CharSequence getCharContent(boolean ignore) {
                return zrodlo;
            }
        };
        StringWriter out = new StringWriter();
        try {
            Path cel = Files.createTempDirectory("kod-pytania");
            boolean ok = javac.getTask(out, null, null, List.of("-d", cel.toString(), "-proc:none", "-Xlint:none"), null, List.of(src)).call();
            return ok ? null : out.toString().lines().filter(l -> l.contains("error")).findFirst().orElse("błąd kompilacji");
        } catch (IOException e) {
            return e.getMessage();
        }
    }
}
