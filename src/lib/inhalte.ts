// Texte, die auf mehreren Seiten gleich stehen (Rückmeldung Katrin und Annekathrin, 05.12.2026).
import type { KatalogNr } from './bilder';

/** Lage in „Auf einen Blick“ (Zielgruppenseiten) und im Abschnitt „Das Haus“ der Startseite */
export const LAGE =
  'Unser SELBSTGEMACHT finden Sie in ländlicher Idylle im Thüringer Vogtland. Eingebettet in grüne Wiesen, Felder und eine feinhügelige Landschaft sind wir in weniger als 2 Stunden von Erfurt, Leipzig, Dresden oder Nürnberg aus erreichbar.';

/** Erlebnisse: Gruppen („Gemeinsam erleben“) und Termine („Erlebnis anfragen“) zeigen dieselben sechs Karten */
export const ERLEBNISSE: { nr: KatalogNr; alt: string; titel: string; text: string }[] = [
  { nr: '250', alt: 'Lamawanderung mit Kind', titel: 'Lamawanderung', text: 'Mit unseren Lamas Ruhe und Gelassenheit erleben.' },
  { nr: '260', alt: 'Pizza backen am Steinofen', titel: 'Pizza backen am Steinofen', text: 'Wir heizen und backen – Sie kreieren Ihre eigene Lieblingspizza.' },
  { nr: '290', alt: 'Baumzelt im Wald', titel: 'Baumzeltübernachtung', text: 'Eine Nacht zwischen den Baumkronen, mit Blick in die Sterne.' },
  { nr: '314', alt: 'Hängematten im Wald', titel: 'Hängemattenauszeit im Wald', text: 'Sanft schaukeln, dem Blätterrauschen lauschen und einfach sein.' },
  { nr: '197', alt: 'Filzen mit Kind', titel: 'Filzen', text: 'Aus Wolle, Wasser und Seife entsteht mit eigenen Händen etwas Bleibendes.' },
  { nr: 'sf0867', alt: 'Gummistiefel im nassen Gras bei der Kräuterwanderung', titel: 'Kräuterwanderung', text: 'Grüne Kraft aus Kräutern – gemeinsam sammeln und genießen.' },
];

/** FAQ Barrierefreiheit (Gruppen und Tagungen) */
export const BARRIEREFREI = 'Unser Haus ist nicht barrierefrei. Alle Räume sind über eine Treppe mit Geländer erreichbar.';
