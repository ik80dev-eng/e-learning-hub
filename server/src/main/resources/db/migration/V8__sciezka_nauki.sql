-- R-111: ścieżka nauki — cel z etapami (JSON: {"stages":[{"name","setIds"}],"newPerDay","maxReviews","advancePct"}); NULL = zwykły cel
ALTER TABLE goal ADD COLUMN path TEXT;
