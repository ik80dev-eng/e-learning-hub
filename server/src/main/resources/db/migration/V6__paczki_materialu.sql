-- R-95, R-96: paczki materiału w formacie kanonicznym.
-- content_hash = SHA-256 pliku zestawu z ostatniego importu: ten sam plik → zestaw pomijany przy imporcie.
-- kod = fragment kodu do pytania jako tekst (JSON: {"jezyk": "java", "tekst": "…"}), nie obrazek.
ALTER TABLE item_set ADD COLUMN content_hash TEXT;
ALTER TABLE item ADD COLUMN kod TEXT;
