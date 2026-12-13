-- R-90: stały identyfikator pytania. item_key zostaje identyfikatorem (do niego przypięte są progress, learned,
-- answer_event i item_difficulty) i od teraz nie zmienia się przy edycji zestawu. content_key = klucz z bieżącej
-- treści „pytanie→odpowiedź”, do dopasowania pytań przy następnej edycji. Do dziś oba były równe.
ALTER TABLE item ADD COLUMN content_key TEXT;
UPDATE item SET content_key = item_key;
CREATE INDEX IF NOT EXISTS item_content ON item(set_id, content_key);

-- Odczyty postępu i historii po pytaniu (statystyki, trudność) przy dziesiątkach tysięcy pytań
CREATE INDEX IF NOT EXISTS answer_event_item ON answer_event(set_id, item_key);
