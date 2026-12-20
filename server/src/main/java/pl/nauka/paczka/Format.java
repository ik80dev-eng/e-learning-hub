package pl.nauka.paczka;

import java.util.List;

/**
 * R-95: format kanoniczny materiału (wersja 1). Jeden plik JSON na zestaw ({@code zestawy/<id>.json}),
 * obszary i tematy w {@code obszary.json}, obrazki w {@code obrazy/<sha256>.<rozszerzenie>}.
 * Opis formatu z przykładem: {@code material/README.md}. W plikach nigdy nie ma wyników ani postępu.
 */
public final class Format {

    public static final int WERSJA = 1;

    private Format() {}

    /** Fragment kodu do pytania jako tekst (nie obrazek). {@code kompiluj} — CI sprawdza, że się kompiluje (R-98). */
    public record Kod(String jezyk, String tekst, Boolean kompiluj) {}

    /**
     * Pytanie. {@code id} nadany raz w pliku się nie zmienia — do niego przypięty jest postęp ucznia.
     * W treści i wyjaśnieniu mogą być znaczniki jak w formacie importu ({@code [obraz flagi/pl.svg]}),
     * a obrazek z paczki: {@code [obraz sha256:<64 znaki hex>.svg]}.
     */
    public record Pytanie(String id, String tresc, List<String> odpowiedzi, List<String> bledne, String wyjasnienie,
                          Kod kod, Integer trudnosc, Boolean odwrotne) {}

    public record Zestaw(Integer format, String id, String temat, String nazwa, Integer kolejnosc, List<Pytanie> pytania) {}

    public record Obszar(String id, String nazwa) {}

    public record Temat(String id, String obszar, String nazwa, String app) {}

    public record Obszary(Integer format, List<Obszar> obszary, List<Temat> tematy) {}
}
