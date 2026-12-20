package pl.nauka.zgloszenia;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import pl.nauka.app.StudentService;

import java.util.List;
import java.util.Map;

/**
 * R-103: zgłaszanie pytań.
 *   POST /api/zgloszenia            — uczeń (nagłówek X-Student, przy PIN-ie także X-Student-Token)
 *   GET  /api/zgloszenia?stan=nowe  — rodzic: kolejka poprawek (nowe | poprawione | odrzucone | wszystkie)
 *   GET  /api/zgloszenia/licznik    — rodzic: ile otwartych
 *   PUT  /api/zgloszenia/{id}       — rodzic: {"stan": "poprawione" | "odrzucone" | "nowe"}
 */
@RestController
@RequestMapping("/api/zgloszenia")
@Tag(name = "Zgłoszenia pytań", description = "Uczeń zgłasza pytanie z błędem; rodzic prowadzi kolejkę poprawek do kolejnych paczek")
public class ZgloszeniaController {

    public record Stan(String stan) {}

    private final ZgloszeniaService service;
    private final StudentService students;

    public ZgloszeniaController(ZgloszeniaService service, StudentService students) {
        this.service = service;
        this.students = students;
    }

    @PostMapping
    @Operation(summary = "Zgłoś pytanie", description = "powod: odpowiedz (błąd w odpowiedzi), niejasne, obrazek (zły obrazek), inne (wymaga komentarza). "
        + "Ponowne zgłoszenie tego samego pytania z tym samym powodem nie tworzy duplikatu.")
    public Map<String, Long> zglos(@RequestHeader(value = StudentService.HEADER, required = false) Long uczen,
                                   @RequestBody ZgloszeniaService.Nowe in) {
        return Map.of("id", service.zglos(students.require(uczen), in));
    }

    @GetMapping
    @Operation(summary = "Kolejka zgłoszeń (rodzic)", description = "Najnowsze pierwsze. pytanie i odpowiedzi — aktualne, a gdy pytania już nie ma — z chwili zgłoszenia.")
    public List<ZgloszeniaService.Zgloszenie> lista(@RequestParam(defaultValue = "nowe") String stan) {
        return service.lista(stan);
    }

    @GetMapping("/licznik")
    @Operation(summary = "Ile otwartych zgłoszeń (rodzic)")
    public Map<String, Integer> licznik() {
        return Map.of("nowe", service.otwarte());
    }

    @PutMapping("/{id}")
    @Operation(summary = "Zmień stan zgłoszenia (rodzic)")
    public Map<String, Boolean> stan(@PathVariable long id, @RequestBody Stan body) {
        service.ustawStan(id, body == null ? null : body.stan());
        return Map.of("ok", true);
    }
}
