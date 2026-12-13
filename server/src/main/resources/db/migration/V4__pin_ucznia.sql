-- R-91: PIN ucznia. Skrót PIN-u w istniejącej kolumnie student.pin_hash (format pbkdf2$iteracje$sól$skrót — ten sam
-- liczy apka na Androidzie). Sekret do podpisywania tokenów ucznia trzymany w bazie, żeby przetrwał restart serwera.
CREATE TABLE IF NOT EXISTS app_secret (
    name  TEXT PRIMARY KEY,
    value TEXT NOT NULL
);
