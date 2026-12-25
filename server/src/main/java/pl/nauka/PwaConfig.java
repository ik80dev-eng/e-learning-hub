package pl.nauka;

import org.springframework.boot.web.server.MimeMappings;
import org.springframework.boot.web.server.WebServerFactoryCustomizer;
import org.springframework.boot.web.servlet.server.ConfigurableServletWebServerFactory;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/**
 * R-101: PWA. Manifest (/manifest.webmanifest) i Service Worker (/sw.js) leżą w katalogu ze stronami (STATIC_DIR).
 * Tomcat nie zna rozszerzenia .webmanifest, więc dopisujemy typ. Nagłówek Cache-Control: no-cache dla sw.js
 * dokłada Spring Security (domyślnie dla każdej odpowiedzi bez własnego nagłówka), więc nowa wersja
 * Service Workera trafia do urządzeń od razu.
 */
@Configuration
public class PwaConfig {

    @Bean
    WebServerFactoryCustomizer<ConfigurableServletWebServerFactory> webmanifestMime() {
        return factory -> {
            MimeMappings mappings = new MimeMappings(MimeMappings.DEFAULT);
            mappings.add("webmanifest", "application/manifest+json");
            factory.setMimeMappings(mappings);
        };
    }
}
