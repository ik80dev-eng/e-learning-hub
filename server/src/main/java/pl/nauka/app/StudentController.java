package pl.nauka.app;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

/**
 * Uczniowie (R-49, R-51).
 * GET    /api/students          — publiczne: lista do wyboru na ekranie startowym
 * POST   /api/students          — publiczne: „Jestem tu nowy” {"name":"Ola"}
 * PUT    /api/students/{id}     — publiczne: zmiana imienia {"name":"Ola"}
 * DELETE /api/students/{id}     — rodzic: usunięcie ucznia z całym postępem
 * GET    /api/student           — uczeń z nagłówka X-Student (bez nagłówka: uczeń 1)
 * POST   /api/student/name      — zmiana imienia ucznia z nagłówka
 * POST   /api/students/{id}/login — R-91: PIN ucznia → token do nagłówka X-Student-Token {"pin":"1234"}
 * PUT    /api/students/{id}/pin   — R-91: rodzic ustawia PIN ucznia {"pin":"1234"} albo usuwa {"pin":null}
 */
@RestController
@RequestMapping("/api")
public class StudentController {

    private final StudentService students;
    private final StudentPins pins;

    public StudentController(StudentService students, StudentPins pins) {
        this.students = students;
        this.pins = pins;
    }

    /** R-91: wejście ucznia z PIN-em. Uczeń bez PIN-u też dostaje token (PIN może dojść później). */
    @PostMapping("/students/{id}/login")
    public Map<String, Object> login(@PathVariable long id, @RequestBody(required = false) Map<String, String> body) {
        StudentService.Student s = students.get(id);
        return Map.of("token", pins.login(id, body == null ? null : body.get("pin")), "student", s);
    }

    /** R-91: rodzic ustawia albo usuwa PIN ucznia. */
    @PutMapping("/students/{id}/pin")
    public StudentService.Student pin(@PathVariable long id, @RequestBody(required = false) Map<String, String> body) {
        students.get(id);
        pins.set(id, body == null ? null : body.get("pin"));
        return students.get(id);
    }

    @GetMapping("/students")
    public List<StudentService.Student> list() {
        return students.list();
    }

    @PostMapping("/students")
    public StudentService.Student create(@RequestBody Map<String, String> body) {
        return students.create(body.get("name"));
    }

    @PutMapping("/students/{id}")
    public StudentService.Student rename(@PathVariable long id, @RequestBody Map<String, String> body) {
        return students.rename(id, body.get("name"));
    }

    /** R-79: motyw ucznia (tylko rodzic): {"theme": "klocki" | "zwykly"}. */
    @PutMapping("/students/{id}/motyw")
    public StudentService.Student theme(@PathVariable long id, @RequestBody Map<String, String> body) {
        return students.setTheme(id, body == null ? null : body.get("theme"));
    }

    @DeleteMapping("/students/{id}")
    public Map<String, Boolean> delete(@PathVariable long id) {
        students.delete(id);
        return Map.of("deleted", true);
    }

    @GetMapping("/student")
    public StudentService.Student get(@RequestHeader(value = StudentService.HEADER, required = false) Long student) {
        return students.get(students.require(student));
    }

    @PostMapping("/student/name")
    public StudentService.Student setName(@RequestHeader(value = StudentService.HEADER, required = false) Long student,
                                          @RequestBody Map<String, String> body) {
        return students.rename(students.require(student), body.get("name"));
    }
}
