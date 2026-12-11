// Seitentitel und Beschreibungen für Suchmaschinen und die Vorschau beim Teilen.
// EINE Stelle für alle festen Seiten. Die Sitemap liest diese Liste ebenfalls.
// Neue Seite: hier eintragen, sonst fehlt sie in der Sitemap.
//
// Richtwerte: Titel bis ca. 60 Zeichen, Beschreibung bis ca. 155 Zeichen
// (längere Texte kürzt Google in der Trefferliste). Stand: ENTWURF, Abstimmung mit Katrin und Annekathrin (Doc „Seitentitel und Beschreibungen“).

export interface Seite {
  pfad: string;
  titel: string; // <title> und Teilen-Titel
  beschreibung: string; // <meta name="description"> und Teilen-Text
  bild?: string; // Teilen-Bild (Pfad in public/ oder absolute URL), Standard: Haus von außen, siehe Basis.astro
  sitemap?: boolean; // Standard: true
}

export const SEITEN = {
  start: {
    pfad: '/',
    titel: 'SELBSTGEMACHT – Gäste- und Seminarhaus in Thüringen',
    beschreibung:
      'Ein Haus, exklusiv für eine Gruppe: Gäste- und Seminarhaus in Arnsgrün für Gruppen, Tagungen, Kurse und Retreats, 22 Betten (bis zu 30 mit Aufbettung) in 10 Zimmern mit eigenem Bad.',
  },
  gruppen: {
    pfad: '/gruppen/',
    titel: 'Gruppenunterkunft für Familien und Freunde · SELBSTGEMACHT',
    beschreibung:
      'Das ganze Haus für Familientreffen, Freundeskreise und Gruppen: 10 Zimmer, 22 Betten (bis zu 30 mit Aufbettung), Küche, 2 Terrassen, Holzkohlegrill, Steinbackofen, Außenküche.',
  },
  tagungen: {
    pfad: '/tagungen/',
    titel: 'Tagungshaus für Teams und Workshops · SELBSTGEMACHT',
    beschreibung:
      'Das ganze Haus zum ungestörten Tagen: Seminarraum mit Technik, Verpflegung, individuelle Rahmenprogramme. Für Teams, Workshops und Seminare in Thüringen.',
  },
  kursleitende: {
    pfad: '/kursleitende/',
    titel: 'Seminarhaus für Kurse und Retreats · SELBSTGEMACHT',
    beschreibung:
      'Das ganze Haus für Kurs oder Retreat: Seminarraum, Unterkunft und Verpflegung für die Gruppe. Auf Wunsch veröffentlichen wir Ihren Kurs auf unserer Seite.',
  },
  termine: {
    pfad: '/termine/',
    titel: 'Kurse, Retreats und Veranstaltungen · SELBSTGEMACHT',
    beschreibung:
      'Termine im Gäste- und Seminarhaus SELBSTGEMACHT: Kurse, Retreats und Veranstaltungen der nächsten 15 Monate in Arnsgrün, Thüringen.',
  },
  ueberUns: {
    pfad: '/ueber-uns/',
    titel: 'Über uns: Gastgeberinnen und Haus · SELBSTGEMACHT',
    beschreibung:
      'Wer hinter SELBSTGEMACHT steht: Katrin und Annekathrin, ein ehemaliger Konsum als Gästehaus, Lamas und Bienen – und was Gastgeber sein für uns heißt.',
  },
  impressum: {
    pfad: '/impressum/',
    titel: 'Impressum · SELBSTGEMACHT',
    beschreibung: 'Impressum des Gäste- und Seminarhauses SELBSTGEMACHT, Arnsgrün 56, Zeulenroda-Triebes.',
  },
  datenschutz: {
    pfad: '/datenschutz/',
    titel: 'Datenschutz · SELBSTGEMACHT',
    beschreibung: 'Datenschutzerklärung der Website von SELBSTGEMACHT: keine Cookies, kein Tracking, Anfragen nur per Formular oder E-Mail.',
  },
  nichtGefunden: {
    pfad: '/404',
    titel: 'Seite nicht gefunden · SELBSTGEMACHT',
    beschreibung: 'Diese Seite gibt es nicht (mehr).',
    sitemap: false,
  },
} satisfies Record<string, Seite>;

export type SeitenSchluessel = keyof typeof SEITEN;

// Hauptmenü (Kopf und Menü mobil), Reihenfolge nach Spec 21.11.
// „Kontakt“ (nur Desktop, Anker #kontakt am Footer) ergänzt Kopf.astro selbst.
// linie: Farbe der Unterstreichung bei Hover und aktivem Punkt = Kennfarbe der Zielseite (sonst Grün).
export const MENUE: { href: string; text: string; linie?: string }[] = [
  { href: SEITEN.gruppen.pfad, text: 'Gruppen', linie: 'var(--color-audience-gruppen)' },
  { href: SEITEN.tagungen.pfad, text: 'Tagungen', linie: 'var(--color-audience-tagungen)' },
  { href: SEITEN.kursleitende.pfad, text: 'Kursleitende', linie: 'var(--color-audience-kursleitende)' },
  { href: SEITEN.termine.pfad, text: 'Termine' },
  { href: SEITEN.ueberUns.pfad, text: 'Über uns' },
];
