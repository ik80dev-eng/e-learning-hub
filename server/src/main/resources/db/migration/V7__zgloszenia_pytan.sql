-- R-103: zgłoszenia pytań z aplikacji — kolejka poprawek do kolejnych paczek materiału.
-- Treść pytania zapisana w chwili zgłoszenia, bo pytanie może się potem zmienić albo zniknąć z paczki.
CREATE TABLE IF NOT EXISTS question_report (
    id          INTEGER PRIMARY KEY,
    student_id  INTEGER NOT NULL,
    set_id      TEXT    NOT NULL,
    item_key    TEXT    NOT NULL,
    question    TEXT    NOT NULL,
    answers     TEXT    NOT NULL,            -- JSON, jak item.answers
    reason      TEXT    NOT NULL CHECK (reason IN ('odpowiedz', 'niejasne', 'obrazek', 'inne')),
    comment     TEXT    NOT NULL DEFAULT '',
    status      TEXT    NOT NULL DEFAULT 'nowe' CHECK (status IN ('nowe', 'poprawione', 'odrzucone')),
    created_at  TEXT    NOT NULL,
    resolved_at TEXT
);
CREATE INDEX IF NOT EXISTS question_report_status ON question_report(status, created_at);
CREATE INDEX IF NOT EXISTS question_report_item ON question_report(set_id, item_key);
