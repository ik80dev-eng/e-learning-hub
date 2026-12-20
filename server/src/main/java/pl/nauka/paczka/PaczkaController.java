package pl.nauka.paczka;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;
import pl.nauka.images.MissingImages;

import java.io.IOException;
import java.io.InputStream;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.List;

/**
 * Paczki materiału (R-96) i raport braków (R-99). Tylko rodzic.
 * POST /api/material/paczka?proba=true  — podgląd zmian bez zapisu (domyślnie); proba=false — zastosowanie
 * GET  /api/material/paczka             — cały materiał z bazy jako paczka (format kanoniczny, R-95)
 * GET  /api/material/braki              — czego brakuje: tematy poniżej celu, pytania bez wyjaśnienia i trudności, obrazki
 */
@RestController
@RequestMapping("/api/material")
public class PaczkaController {

    public record TematPonizej(String id, String nazwa, int pytania, int brakuje) {}

    public record PytanieBez(String zestaw, String pytanie) {}

    public record Braki(int cel, String obszar, List<TematPonizej> tematy, int bezWyjasnieniaRazem, List<PytanieBez> bezWyjasnienia,
                        int bezTrudnosciRazem, List<PytanieBez> bezTrudnosci, List<MissingImages.Missing> obrazki) {}

    static final int PROBKA = 200;

    private final PaczkaService paczki;
    private final JdbcTemplate jdbc;
    private final MissingImages brakujace;

    public PaczkaController(PaczkaService paczki, JdbcTemplate jdbc, MissingImages brakujace) {
        this.paczki = paczki;
        this.jdbc = jdbc;
        this.brakujace = brakujace;
    }

    @Operation(summary = "Import paczki materiału",
        description = "Zip: obszary.json, zestawy/<id>.json, obrazy/<sha256>.<ext>. Domyślnie tylko podgląd zmian (proba=true).")
    @PostMapping(value = "/paczka", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public PaczkaService.Raport importuj(@RequestParam("plik") MultipartFile plik,
                                         @Parameter(description = "true — tylko podgląd, false — zapis")
                                         @RequestParam(defaultValue = "true") boolean proba) throws IOException {
        if (plik.isEmpty()) throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Pusty plik");
        try (InputStream in = plik.getInputStream()) {
            return paczki.importuj(in, proba);
        } catch (IllegalArgumentException e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, e.getMessage());
        } catch (java.util.zip.ZipException e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "To nie jest poprawny plik zip: " + e.getMessage());
        }
    }

    @Operation(summary = "Eksport materiału jako paczka", description = "Identyfikatory pytań = obecne klucze, więc postęp zostaje po imporcie.")
    @GetMapping("/paczka")
    public ResponseEntity<byte[]> eksport() throws IOException {
        String nazwa = "material-" + LocalDate.now(ZoneId.of("Europe/Warsaw")) + ".zip";
        return ResponseEntity.ok()
            .contentType(MediaType.parseMediaType("application/zip"))
            .header(HttpHeaders.CONTENT_DISPOSITION, ContentDisposition.attachment().filename(nazwa).build().toString())
            .header(HttpHeaders.CACHE_CONTROL, "no-store")
            .body(paczki.eksport());
    }

    @Operation(summary = "Raport braków materiału (R-99)")
    @GetMapping("/braki")
    public Braki braki(@RequestParam(defaultValue = "150") int cel, @RequestParam(defaultValue = "it") String obszar) {
        List<TematPonizej> tematy = jdbc.query(
            "SELECT t.id, t.name, COUNT(i.item_key) FROM topic t LEFT JOIN item_set s ON s.topic_id = t.id "
                + "LEFT JOIN item i ON i.set_id = s.id AND i.reversed = 0 WHERE t.area_id = ? GROUP BY t.id, t.name, t.sort ORDER BY t.sort, t.id",
            (rs, n) -> new TematPonizej(rs.getString(1), rs.getString(2), rs.getInt(3), Math.max(0, cel - rs.getInt(3))),
            obszar).stream().filter(t -> t.brakuje() > 0).toList();
        String wObszarze = "FROM item i JOIN item_set s ON s.id = i.set_id JOIN topic t ON t.id = s.topic_id WHERE t.area_id = ? AND i.reversed = 0 ";
        String bezWyj = wObszarze + "AND TRIM(COALESCE(i.hint, '')) = '' ";
        String bezTr = wObszarze + "AND NOT EXISTS (SELECT 1 FROM item_difficulty d WHERE d.set_id = i.set_id AND d.item_key = i.item_key) ";
        return new Braki(cel, obszar, tematy,
            licz(bezWyj, obszar), probka(bezWyj, obszar),
            licz(bezTr, obszar), probka(bezTr, obszar),
            brakujace.missing());
    }

    private int licz(String sql, String obszar) {
        Integer n = jdbc.queryForObject("SELECT COUNT(*) " + sql, Integer.class, obszar);
        return n == null ? 0 : n;
    }

    private List<PytanieBez> probka(String sql, String obszar) {
        return jdbc.query("SELECT i.set_id, i.item_key " + sql + "ORDER BY s.sort, i.set_id, i.ord LIMIT " + PROBKA,
            (rs, n) -> new PytanieBez(rs.getString(1), rs.getString(2)), obszar);
    }
}
