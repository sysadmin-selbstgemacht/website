// @ts-check
import { defineConfig } from 'astro/config';

// Rein statischer Build, keine Integrationen.
// `site` wird beim Go-live auf https://selbst-gemacht.eu gesetzt.
export default defineConfig({
  output: 'static',
  site: 'https://selbst-gemacht.fabian-liesch.workers.dev',
  // Schnellere Builds (09.12.2026): AVIF mit geringem Rechenaufwand. Standard (effort 4) brauchte
  // ohne Zwischenspeicher rund 10 Minuten für alle Bildgrößen; jedes Speichern im Termin-Formular baut neu.
  image: { service: { entrypoint: 'astro/assets/services/sharp', config: { avif: { effort: 1 } } } },
});
