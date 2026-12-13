package db.migration;

import org.flywaydb.core.api.migration.BaseJavaMigration;
import org.flywaydb.core.api.migration.Context;

import java.sql.Connection;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.HashSet;
import java.util.Set;

/**
 * R-90: kolumny dodawane przed Flywayem przy każdym starcie (dawne SeedLoader.migrate). Baza z malinki ma je już
 * wszystkie, ale na wszelki wypadek — bezpiecznie dla każdej starszej kopii — uzupełniamy brakujące.
 * Na nowej bazie (V1 w całości) nic nie robi.
 */
public class V2__Kolumny_sprzed_Flywaya extends BaseJavaMigration {

    @Override
    public void migrate(Context context) throws Exception {
        Connection c = context.getConnection();
        try (Statement st = c.createStatement()) {
            if (!columns(c, "student").contains("theme")) {
                st.execute("ALTER TABLE student ADD COLUMN theme TEXT NOT NULL DEFAULT 'zwykly'");
                st.execute("UPDATE student SET theme = 'klocki' WHERE lower(name) LIKE 'seb%'");   // R-79
            }
            if (!columns(c, "item_set").contains("seed_text")) {
                st.execute("ALTER TABLE item_set ADD COLUMN seed_text TEXT");
                st.execute("UPDATE item_set SET seed_text = source_text WHERE version = 1 AND source_text IS NOT NULL");   // R-75
            }
            Set<String> goal = columns(c, "goal");
            if (!goal.contains("say_tries")) st.execute("ALTER TABLE goal ADD COLUMN say_tries INTEGER NOT NULL DEFAULT 0");
            if (!goal.contains("mastered_level")) st.execute("ALTER TABLE goal ADD COLUMN mastered_level INTEGER NOT NULL DEFAULT 3");
            if (!goal.contains("learn_first")) st.execute("ALTER TABLE goal ADD COLUMN learn_first INTEGER NOT NULL DEFAULT 1");
            if (!goal.contains("options")) st.execute("ALTER TABLE goal ADD COLUMN options TEXT NOT NULL DEFAULT '{}'");
            if (!goal.contains("selection")) st.execute("ALTER TABLE goal ADD COLUMN selection TEXT");   // R-70
            if (!goal.contains("pool_keys")) st.execute("ALTER TABLE goal ADD COLUMN pool_keys TEXT");
        }
    }

    static Set<String> columns(Connection c, String table) throws SQLException {
        Set<String> out = new HashSet<>();
        try (Statement st = c.createStatement(); ResultSet rs = st.executeQuery("PRAGMA table_info(" + table + ")")) {
            while (rs.next()) out.add(rs.getString("name"));
        }
        return out;
    }
}
