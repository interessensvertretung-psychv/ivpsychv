/**
 * ============================================================
 *  ZENTRALE EINSTELLUNGEN DER WEBSITE
 * ============================================================
 *  Hier werden Name, Rechtsform, Kontaktdaten, Hosting und
 *  Social-Media-Links gepflegt. Header, Menü, Footer, Impressum
 *  und Datenschutzerklärung lesen ihre Angaben aus dieser Datei.
 *
 *  Alles in [ECKIGEN KLAMMERN] ist ein Platzhalter und muss vor
 *  der Veröffentlichung ersetzt werden.
 * ============================================================
 */

export type Rechtsform = 'initiative' | 'verein';
export type Hosting = 'github-pages' | 'eigener-anbieter';

export const organisation = {
  /** Name, wie er im Header und in Texten erscheint */
  name: 'Interessensvertretung Psychosoziale Versorgung',

  /** Kurzbeschreibung für Suchmaschinen und Link-Vorschauen */
  beschreibung:
    'Politische Patient*inneninitiative von Menschen, die auf psychosoziale Unterstützung angewiesen sind – gemeinsam sichtbar, hörbar und politisch aktiv für eine bedarfsgerechte und zugängliche Versorgung.',

  /**
   * Rechtsform:
   *  - 'initiative' = loser Zusammenschluss ohne Rechtsform
   *  - 'verein'     = Verein (aktuell: nicht eingetragener Verein, n.e.V.)
   * Beim Umstellen auf 'verein' passen sich Impressum,
   * Datenschutz und der Menüpunkt „Organisation“ automatisch an.
   */
  rechtsform: 'verein' as Rechtsform,

  /** Kontakt */
  kontakt: {
    email: 'kontakt@interessensvertretung-psychv.de',
    /** Discord-Server-Einladungslink zur Community */
    discordServer: 'https://discord.gg/tGGANA7hXz',
  },

  /** Seite „Mitglied werden“: Empfängeradresse und verlinkte Dokumente (Dateien in public/dokumente/) */
  mitgliedschaft: {
    /**
     * Auswahl „Ordentliches Mitglied“ / „Fördermitglied“ im Formular.
     */
    foerdermitgliedschaft: true as boolean,
    /**
     * true = Hinweis, dass die Fördermitgliedschaft noch beschlossen werden muss.
     * Nach dem Beschluss (Abstimmung 14.–20. Januar 2027) auf false stellen, die neue
     * Satzung in public/dokumente/ ablegen, unten den Stand anpassen und den Satz zur
     * Fördermitgliedschaft in src/content/organisation/uebersicht.md aktualisieren.
     */
    foerdermitgliedschaftGeplant: true as boolean,
    email: 'mitglied@interessensvertretung-psychv.de',
    satzung: {
      datei: '/dokumente/satzung-interessensvertretung-psychv.pdf',
      stand: 'vom 7. Dezember 2026',
    },
    gruppenregeln: {
      datei: '/dokumente/gruppenregeln-interessensvertretung-psychv.pdf',
      stand: 'Stand 25. Oktober 2026',
    },
  },

  /**
   * Verantwortliche Person (natürliche Person). Ohne Verein: Anbieterin
   * im Impressum und Verantwortliche im Datenschutz. Mit Verein:
   * redaktionell Verantwortliche nach § 18 Abs. 2 MStV.
   */
  verantwortlich: {
    name: 'Dr. Marie Bellet',
    /** optionale Zusatzzeile über der Straße, z. B. c/o-Angabe – leer lassen = wird nicht angezeigt */
    zusatz: 'c/o Praxis für Psychotherapie Susanne Laszczyk',
    strasse: 'Kaiser-Friedrich-Str. 40a',
    ort: '75172 Pforzheim',
    email: 'kontakt@interessensvertretung-psychv.de',
    telefon: '', // optional, z. B. '[+49 ...]' – leer lassen = wird nicht angezeigt
  },

  /** Angaben zum Verein (rechtsform: 'verein') */
  verein: {
    name: 'Interessensvertretung Psychosoziale Versorgung',
    /** Rechtsform, wie sie im Impressum steht */
    rechtsformText: 'nicht eingetragener Verein (n.e.V.)',
    /** Sitz laut Satzung (§ 1 Abs. 3) – leer = wird nicht angezeigt */
    sitz: 'Tübingen',
    /** optionale Zusatzzeile über der Straße, z. B. c/o-Angabe */
    zusatz: 'c/o Praxis für Psychotherapie Susanne Laszczyk',
    strasse: 'Kaiser-Friedrich-Str. 40a',
    ort: '75172 Pforzheim',
    /** Vertretungsberechtigte Vorstandsmitglieder laut Satzung */
    vertretungsberechtigt: ['Dr. Marie Bellet', 'Ute Bernhart'],
    /** Nur bei eingetragenem Verein (e. V.) ausfüllen – leer = kein Registereintrag */
    registergericht: '',
    registernummer: '',
  },

  /**
   * Hosting – bestimmt den entsprechenden Abschnitt der
   * Datenschutzerklärung.
   *  - 'github-pages'      = GitHub Pages (GitHub Inc., USA)
   *  - 'eigener-anbieter'  = anderer Anbieter, Angaben unten eintragen
   */
  hosting: 'github-pages' as Hosting,
  hostingAnbieter: {
    name: '[Name des Hosting-Anbieters]',
    anschrift: '[Anschrift des Anbieters]',
    datenschutzUrl: '[https://link-zur-datenschutzerklaerung-des-anbieters]',
  },

  /**
   * Social Media – leere URL ('') = Icon wird als „bald verfügbar“
   * angezeigt. Sobald der Account existiert, einfach URL eintragen.
   */
  social: {
    instagram: 'https://www.instagram.com/interessensvertretung.psychv/',
  },

  /** Zuständige Datenschutz-Aufsichtsbehörde (Bundesland des Sitzes) */
  aufsichtsbehoerde: {
    name: 'Der Landesbeauftragte für den Datenschutz und die Informationsfreiheit Baden-Württemberg',
    url: 'https://www.baden-wuerttemberg.datenschutz.de',
  },

  /** Stand der Rechtstexte */
  standRechtstexte: 'Dezember 2026',
};

/* ------------------------------------------------------------
 *  MENÜ
 *  Reihenfolge = Reihenfolge im Menü. `sichtbar: false` blendet
 *  einen Punkt aus, ohne die Seite zu löschen.
 *  Die Unterpunkte bei „Organisation“ werden automatisch aus
 *  src/content/organisation/ erzeugt (nur sichtbare Seiten).
 * ------------------------------------------------------------ */
export interface SubMenuItem {
  titel: string;
  pfad: string;
}

export interface MenuItem {
  titel: string;
  pfad: string;
  sichtbar: boolean;
  hervorgehoben?: boolean;
  unterpunkte?: SubMenuItem[];
}

export const menu: MenuItem[] = [
  { titel: 'Startseite', pfad: '/', sichtbar: true },
  { titel: 'Über uns', pfad: '/ueber-uns/', sichtbar: true },
  { titel: 'Unsere Ziele', pfad: '/ziele/', sichtbar: true },
  {
    titel: 'Mitmachen',
    pfad: '/mitmachen/',
    sichtbar: true,
    unterpunkte: [
      { titel: 'Mitglied werden', pfad: '/mitglied-werden/' },
      { titel: 'Discord-Server (Austausch)', pfad: '/mitmachen/#discord' },
    ],
  },
  { titel: 'Aktuelles', pfad: '/aktuelles/', sichtbar: true },
  { titel: 'Organisation', pfad: '/organisation/', sichtbar: true },
  { titel: 'Kontakt', pfad: '/kontakt/', sichtbar: true },
  { titel: 'Hilfe in Krisen', pfad: '/hilfe-in-krisen/', sichtbar: true, hervorgehoben: true },
];

/** Hilfsfunktion: Ist ein Wert noch ein Platzhalter? */
export const istPlatzhalter = (wert: string) => !wert || /^\[.*\]$/.test(wert.trim());
