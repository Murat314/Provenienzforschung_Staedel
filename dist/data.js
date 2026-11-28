const museum = "https://sammlung.staedelmuseum.de/de/werk/";

const researchSources = {
  nationalgalerie: {
    title: "Beckmann-Werkverzeichnis · Aktenverweis, Blatt 676–677",
    origin: "extern",
    url: "https://max-beckmann.org/research/primaerquellen/b-zentralarchiv-i-ng-0933-angebote-von-gemaelden-1931"
  },
  archiv: {
    title: "Zentralarchiv SMB · I/NG 0933",
    origin: "extern",
    url: "https://archive.spk-berlin.de/actaproweb/archive.xhtml?id=Vz++++++f991d750-227a-525c-b500-3f0a4cb1a348"
  },
  staedelBericht: {
    title: "Städel Stories · Die Provenienz des Eisgang",
    origin: "staedel",
    url: "https://stories.staedelmuseum.de/de/max-beckmanns-eisgang-bleibt-im-staedel"
  },
  eisgangKatalog: {
    title: "Städel-Katalog · Eisgang, Inv. 2169",
    origin: "staedel",
    url: museum + "eisgang"
  },
  beckmann: {
    title: "Beckmann-Werkverzeichnis · Nr. 224",
    origin: "extern",
    url: "https://max-beckmann.org/gemaelde/224-eisgang"
  },
  geffroy: {
    title: "Gustave Geffroy · L’Œuvre de E. Carrière, Abschnitt „Divers“",
    origin: "extern",
    url: "https://upload.wikimedia.org/wikipedia/commons/3/3c/L%27oeuvre_de_E._Carri%C3%A8re%3B_%28IA_gri_33125007998145%29.pdf"
  },
  paris1907: {
    title: "Pariser Ausstellungskatalog 1907 · S. 66, Nr. 42–43",
    origin: "extern",
    url: "https://upload.wikimedia.org/wikipedia/commons/4/44/Exposition_de_l%27uvre_de_Eug%C3%A8ne_Carri%C3%A8re_au_palais_de_l%27%C3%A9cole_nationale_des_beaux-arts%2C_quai_malaquais%2C_Mai-Juin_1907_-_Catalogue_des_uvres_expos%C3%A9es_%28IA_expositiondeluvr00carr%29.pdf"
  },
  schlafKatalog: {
    title: "Städel-Katalog · Der Schlaf, Inv. 2414, Rapetti 352",
    origin: "staedel",
    url: museum + "der-schlaf"
  }
};

export const states = {
  dokumentiert: { label: "Dokumentierte Angabe", short: "Dokumentiert", description: "Eine Angabe, die eine veröffentlichte Quelle ohne ausdrücklichen Unsicherheitsmarker aufführt." },
  luecke: { label: "Überlieferungslücke", short: "Lücke", description: "Der Katalog markiert einen fehlenden Abschnitt der Objektgeschichte mit drei Punkten." },
  hypothese: { label: "Hypothese", short: "Hypothese", description: "Der Katalog stellt eine historische Angabe als Vermutung oder Wahrscheinlichkeit dar." },
  offen: { label: "Ausdrücklich offen", short: "Offene Angabe", description: "Der Erläuterungstext benennt eine konkrete ungeklärte Frage, etwa zum Eigentum." },
  erinnerung: { label: "Spätere Erinnerung", short: "Erinnerung", description: "Ein später veröffentlichter Bericht gibt die Erinnerung einer Person an den damaligen Zeitpunkt wieder." },
  zuordnung: { label: "Offene Werkzuordnung", short: "Werkzuordnung", description: "Eine historische Quelle nennt ein ähnliches Werk. Ob es mit dem Städel-Werk identisch ist, bleibt offen." }
};

export const origins = {
  staedel: { label: "Städel Museum" },
  extern: { label: "Externe Quelle", short: "Extern" },
  gemischt: { label: "Städel und externe Quellen", short: "Teils extern" }
};

export const works = [
  {
    id: "eisgang", artist: "Max Beckmann", title: "Eisgang", year: "1923", inventory: "Inv. 2169",
    source: researchSources.eisgangKatalog.url, image: "./assets/eisgang.jpg",
    credit: "Städel Museum, Frankfurt am Main, Eigentum des Städelschen Museums-Vereins e.V. sowie der Bundesrepublik Deutschland.",
    alt: "Expressionistische Ansicht des Mains mit Eisschollen und dunkler Frankfurter Silhouette",
    focus: "luecke",
    summary: "Ein abgelehntes Kaufangebot 1931, eine Erinnerung an 1939 und der belegte Verkauf an Alfred Mieth 1953.",
    acquisition: {
      id: "eisgang-mieth-1953",
      recordId: "mieth",
      label: "Erwerb von Eisgang durch Alfred Mieth",
      type: "E8_Acquisition",
      relations: [
        {
          property: "P24_transferred_title_of", role: "Werk",
          target: { id: "eisgang", kind: "work", type: "E22_Human-Made_Object", label: "Eisgang · Inv. 2169" },
          sources: [researchSources.eisgangKatalog, researchSources.beckmann]
        },
        {
          property: "P22_transferred_title_to", role: "Erwerber",
          target: { id: "alfred-mieth", type: "E21_Person", label: "Alfred Mieth" },
          sources: [researchSources.eisgangKatalog, researchSources.beckmann]
        },
        {
          property: "P11_had_participant", role: "Am Verkauf beteiligt",
          target: { id: "hanna-bekker-vom-rath", type: "E21_Person", label: "Hanna Bekker vom Rath" },
          sources: [researchSources.eisgangKatalog]
        },
        {
          property: "P4_has_time-span", role: "Jahr des Erwerbs",
          target: { id: "1953", type: "E52_Time-Span", label: "1953", earliest: "1953-01-01T00:00:00", latest: "1954-01-01T00:00:00" },
          sources: [researchSources.beckmann]
        }
      ],
      openQuestion: "Wer gab das Eigentum ab (P23)? Die verlinkten Quellen lassen diese Frage offen."
    },
    records: [
      {
        id: "neuberger", label: "Verkauf an Fritz Neuberger", time: "Vor 1928", status: "dokumentiert", eventType: "E8_Acquisition",
        detail: "Zinglers Kabinett für Kunst- und Bücherfreunde in Frankfurt verkaufte das Gemälde vor 1928 an den Frankfurter Sammler Fritz Neuberger.",
        note: "Der Katalog nennt 1928 als zeitliche Obergrenze für den Verkauf. Ein genaues Verkaufsdatum bleibt offen."
      },
      {
        id: "angebot-1931", label: "Abgelehntes Kaufangebot", time: "1931", status: "dokumentiert",
        details: [
          { text: "Fritz Neuberger bot das Gemälde der Berliner Nationalgalerie an. Die Galerie lehnte ab.", sources: [researchSources.nationalgalerie, researchSources.archiv] },
          { text: "Das Städel gibt Neubergers Besitz bis mindestens Dezember 1931 als nachweisbar an.", sources: [researchSources.staedelBericht] }
        ],
        anchors: ["Zentralarchiv der Staatlichen Museen zu Berlin, I/NG 0933, Blatt 676–677"],
        note: "Angebot und Ablehnung sind über den publizierten Aktenverweis erschlossen. Der Wortlaut der Originalblätter bleibt zu prüfen."
      },
      {
        id: "luecke", label: "Lücke nach Fritz Neuberger", time: "Zwischen 1931 und 1952", status: "luecke",
        detail: "Die veröffentlichten Nachweise reichen für Fritz Neubergers Besitz bis mindestens Dezember 1931. 1952 ist das Gemälde wieder in Frankfurter Privatbesitz belegt.",
        question: "Wer übernahm das Gemälde aus dem Besitz der Neubergers und wer besaß es 1952 in Frankfurt?",
        anchors: ["Nachweis bei Fritz Neuberger bis mindestens Dezember 1931", "Frankfurter Privatbesitz 1952"],
        note: "Die spätere Erinnerung an 1939 gibt einen zusätzlichen Hinweis innerhalb der Lücke. Die Umstände des Übergangs und der Name der Privatsammlung bleiben offen.",
        sources: [researchSources.staedelBericht],
        relatedSources: [researchSources.beckmann]
      },
      {
        id: "erinnerung-1939", label: "Erinnerung an den Besitz", time: "1939, später berichtet", status: "erinnerung",
        detail: "Der Sohn der Neubergers erinnerte sich nach dem Krieg, dass sich das Gemälde bei seiner Emigration 1939 noch im Besitz seiner Eltern befand.",
        note: "Das Jahr 1939 bezeichnet den Zeitpunkt, auf den sich die Erinnerung bezieht.",
        sources: [researchSources.staedelBericht]
      },
      {
        id: "privat", label: "Privatsammlung", time: "Seit mindestens 1952", status: "dokumentiert",
        detail: "Das Gemälde ist ab spätestens 1952 in einer Privatsammlung nachgewiesen. Der Städel-Bericht nennt Frankfurt als Ort.",
        note: "Der Name der Sammlung und ein früherer Zeitpunkt bleiben offen.",
        sources: [researchSources.staedelBericht]
      },
      {
        id: "mieth", label: "Verkauf an Alfred Mieth", time: "1953", status: "dokumentiert", eventType: "E8_Acquisition",
        details: [
          { text: "Der Städel-Katalog verzeichnet den Verkauf durch Hanna Bekker vom Rath an Alfred Mieth in Wiesbaden.", sources: [researchSources.eisgangKatalog] },
          { text: "Das Beckmann-Werkverzeichnis datiert Mieths Erwerb auf 1953 und nennt ihn bis 1967 als Besitzer.", sources: [researchSources.beckmann] }
        ]
      },
      {
        id: "nachlass", label: "Nachlass Alfred Mieth", time: "1967 bis 1994", status: "dokumentiert",
        detail: "Das Werkverzeichnis verzeichnet nach der Station Alfred Mieth von 1967 bis zum Erwerb 1994 Wiesbadener Privatbesitz aus einem Vermächtnis.",
        sources: [researchSources.beckmann]
      },
      {
        id: "verein", label: "Erwerb durch den Museums-Verein", time: "1994", status: "dokumentiert", eventType: "E8_Acquisition",
        detail: "Der Städelsche Museums-Verein erwarb das Gemälde 1994."
      },
      {
        id: "vereinbarung", label: "Vereinbarung mit den Erben", time: "2017", status: "dokumentiert",
        detail: "Der Städelsche Museums-Verein traf 2017 eine Vereinbarung mit den Erben nach Fritz Neuberger. Das Werk verblieb in Frankfurt.",
        note: "Der Katalog führt die Vereinbarung und die ältere Überlieferungslücke als eigenständige Angaben."
      }
    ]
  },
  {
    id: "akt", artist: "Ernst Ludwig Kirchner", title: "Akt im Atelier", year: "Um 1910", inventory: "Dep. 12R",
    source: museum + "akt-im-atelier", image: "./assets/akt.jpg",
    credit: "Städel Museum, Frankfurt am Main.", alt: "Expressionistische Figurendarstellung in Kirchners Atelier",
    focus: "eigentuemer",
    summary: "Eine wahrscheinliche Übergabe in Verwahrung um 1941 und ungeklärte Eigentumsverhältnisse.",
    records: [
      {
        id: "erste-luecke", label: "Frühe Objektgeschichte", time: "Vor dem vermuteten Depositum", status: "luecke",
        detail: "Zu Beginn der Objektgeschichte markiert der Katalog eine Überlieferungslücke.",
        question: "Welche Besitz- oder Verwahrungsstationen vor dem vermuteten Depositum lassen sich belegen?",
        anchors: ["Wahrscheinliches Depositum um 1941"],
        note: "Die zeitliche Lage der Lücke lässt sich aus den Angaben nicht genauer bestimmen."
      },
      {
        id: "kirchner-nachlass", label: "Nachlass Ernst Ludwig Kirchner", time: "Zeitpunkt offen", status: "hypothese",
        detail: "Das Städel nennt den Nachlass des Künstlers als wahrscheinliche Herkunft des Gemäldes.",
        question: "Welche Unterlagen könnten die Zuordnung zum Nachlass bestätigen?"
      },
      {
        id: "depositum", label: "Übergabe in Verwahrung", time: "Um 1941", status: "hypothese", eventType: "E10_Transfer_of_Custody",
        detail: "Laut Städel kam das Werk mit hoher Wahrscheinlichkeit um 1941 zusammen mit der Sammlung Carl Hagemann durch dessen Erben in die Verwahrung des Museums.",
        anchors: ["Sammlung Carl Hagemann", "Wahrscheinliche Verwahrung um 1941"],
        note: "Die Publikation qualifiziert die Übergabe als wahrscheinlich und das Datum als ungefähr."
      },
      {
        id: "eigentuemer", label: "Eigentum bei Deponierung", time: "Zum Zeitpunkt der Übergabe", status: "offen",
        detail: "Im Erläuterungstext zur Objektgeschichte bezeichnet das Städel die Eigentumsverhältnisse zum Zeitpunkt der Deponierung als ungeklärt.",
        question: "Wer war zum Zeitpunkt der wahrscheinlichen Deponierung um 1941 Eigentümer des Gemäldes?",
        anchors: ["Wahrscheinliche Verwahrung um 1941", "Ausdrückliche Angabe im Erläuterungstext"],
        note: "Verwahrung und Eigentum sind im Modell getrennte Aussagen mit eigener Fundstelle."
      }
    ]
  },
  {
    id: "schlaf", artist: "Eugène Carrière", title: "Der Schlaf", year: "1890", inventory: "Inv. 2414",
    source: museum + "der-schlaf", image: "./assets/schlaf.jpg",
    credit: "Städel Museum, Frankfurt am Main.", alt: "Dunkeltonige Malerei einer schlafenden Mutter mit ihrem Kind",
    focus: "luecke-auktion",
    summary: "Eine mögliche frühe Spur bei Henry Lerolle und eine Lücke vor der Genfer Auktion 2004.",
    records: [
      {
        id: "fruehe-luecke", label: "Frühe Objektgeschichte", time: "Vor der Station Lerolle", status: "luecke",
        detail: "Der Städel-Katalog markiert einen offenen Abschnitt vor der ersten namentlich genannten Station Henry Lerolle.",
        question: "Welche Stationen lassen sich vor Henry Lerolle belegen?",
        anchors: ["Henry Lerolle, Paris"]
      },
      {
        id: "lerolle", label: "Henry Lerolle", time: "Ohne Erwerbsdatum", status: "dokumentiert",
        detail: "Henry Lerolle in Paris ist die erste namentlich verzeichnete Station in der Objektgeschichte."
      },
      {
        id: "lerolle-studie", label: "Mögliche Lerolle-Studie", time: "Historischer Katalogeintrag", status: "zuordnung",
        details: [
          { text: "Gustave Geffroy nennt eine Studie zu Le Sommeil von 65 × 81 cm bei H. Lerolle.", sources: [researchSources.geffroy] },
          { text: "Das Gemälde des Städel misst 66,2 × 82,3 cm und ist unten links signiert.", sources: [researchSources.schlafKatalog] },
          { text: "Pariser Katalogeinträge von 1907 nennen weitere ähnlich betitelte Werke. Nr. 42 misst 62 × 79 cm und ist unten rechts signiert. Nr. 43 misst 52 × 71 cm.", sources: [researchSources.paris1907] }
        ],
        question: "Ist die bei Geffroy genannte Studie mit dem Frankfurter Gemälde identisch?",
        anchors: ["Geffroy nennt H. Lerolle und ähnliche Maße", "Städel-Gemälde, Inv. 2414, Werkverzeichnis Rapetti Nr. 352"],
        note: "Die Identität der Lerolle-Studie bleibt offen."
      },
      {
        id: "nachlass-lerolle", label: "Nachlass Henry Lerolle", time: "1929, vermutet", status: "hypothese",
        detail: "Der Katalog führt den Nachlass Lerolle im Jahr 1929 als Vermutung auf."
      },
      {
        id: "luecke-auktion", label: "Lücke vor der Auktion", time: "Zwischen zwei Katalogstationen", status: "luecke",
        detail: "Zwischen dem vermuteten Nachlass Lerolle und der Genfer Versteigerung markiert der Katalog eine Überlieferungslücke.",
        question: "Welche Stationen lassen sich zwischen dem vermuteten Nachlass Lerolle und der Auktion in Genf belegen?",
        anchors: ["Vermuteter Nachlass Henry Lerolle, 1929", "Auktion am 13. Mai 2004"],
        note: "Der erste Anhaltspunkt ist eine Hypothese. Der zweite ist tagesgenau datiert."
      },
      {
        id: "auktion", label: "Auktion in Genf", time: "13. Mai 2004", status: "dokumentiert", eventType: "E8_Acquisition",
        detail: "Das Bild wurde bei Pierre Bergé et Associés in Genf als Los 27 versteigert und kam zu Claus H. Wencke in Bremen."
      },
      {
        id: "schenkung", label: "Schenkung an das Städel", time: "2013", status: "dokumentiert", eventType: "E8_Acquisition",
        detail: "Claus H. Wencke schenkte das Gemälde 2013 dem Städelschen Kunstinstitut."
      }
    ]
  },
  {
    id: "hagemann", artist: "Ernst Ludwig Kirchner", title: "Bildnis Dr. Carl Hagemann", year: "1928", inventory: "Inv. 2058",
    source: museum + "bildnis-dr-carl-hagemann", image: "./assets/hagemann.jpg",
    credit: "Städel Museum, Frankfurt am Main.", alt: "Farbenreiches expressionistisches Porträt des sitzenden Carl Hagemann",
    focus: "depositum",
    summary: "Ein Depositum 1941 und eine Schenkung 1955 als getrennte Stationen desselben Gemäldes.",
    records: [
      {
        id: "kirchner", label: "Ernst Ludwig Kirchner", time: "Erste genannte Station", status: "dokumentiert",
        detail: "Die Objektgeschichte führt den Künstler als erste Station auf."
      },
      {
        id: "schenkung-carl", label: "Schenkung an Carl Hagemann", time: "1933", status: "dokumentiert", eventType: "E8_Acquisition",
        detail: "Das Gemälde ging 1933 als Schenkung an Carl Hagemann in Frankfurt."
      },
      {
        id: "nachlass-hagemann", label: "Nachlass Carl Hagemann", time: "1940", status: "dokumentiert",
        detail: "Der Katalog nennt ab 1940 den Nachlass Carl Hagemanns."
      },
      {
        id: "depositum", label: "Depositum im Städel", time: "1941", status: "dokumentiert", eventType: "E10_Transfer_of_Custody",
        detail: "Der Städel-Katalog dokumentiert für 1941 ein Depositum im Museum in Frankfurt.",
        note: "Das Depositum ist eine Verwahrungsstation. Die Schenkung an das Städelsche Kunstinstitut ist für 1955 dokumentiert.",
        anchors: ["Depositum 1941", "Schenkung 1955"]
      },
      {
        id: "schenkung-fritz", label: "Schenkung an das Städel", time: "1955", status: "dokumentiert", eventType: "E8_Acquisition",
        detail: "Fritz Hagemann schenkte das Werk 1955 dem Städelschen Kunstinstitut in Frankfurt."
      }
    ]
  }
];

export const bibliography = [
  { title: "Konzept der Digitalen Sammlung", author: "Städel Museum", origin: "staedel", detail: "Kennzeichnung von Überlieferungslücken, ungesicherten Angaben und Bildnachnutzung.", url: "https://sammlung.staedelmuseum.de/de/konzept" },
  { title: "Forschung & Restaurierung", author: "Städel Museum", origin: "staedel", detail: "Provenienzforschung und Historisches Archiv des Museums.", url: "https://www.staedelmuseum.de/de/das-staedel/forschung-restaurierung" },
  { title: "PROV-A", author: "Fabio Mariani · 2025", origin: "extern", detail: "Ein Werkzeug für strukturierte Provenienzdaten und Abfragen zu fehlenden Angaben.", url: "https://doi.org/10.17175/2025_012" },
  { title: "Introducing VISU", author: "Fabio Mariani · COMHUM 2022", origin: "extern", detail: "Kategorien für Vagheit, Unvollständigkeit, Subjektivität und Unsicherheit in Provenienzangaben.", url: "https://nbn-resolving.org/urn:nbn:de:0074-3602-3" },
  { title: "CIDOC CRM", author: "ICOM CIDOC · Version 7.1.3", origin: "extern", detail: "Referenzmodell für Kulturerbedaten. E8 beschreibt Eigentumsübertragung, E10 den Wechsel der Verwahrung.", url: "https://cidoc-crm.org/sites/default/files/Documents/cidoc_crm_version_7.1.3.html" },
  { title: "CRMinf", author: "CIDOC CRM", origin: "extern", detail: "Erweiterung zur Beschreibung von Schlussfolgerungen und Argumentation.", url: "https://cidoc-crm.org/crminf" }
];

export function recordOrigin(record) {
  return record.details ? "gemischt" : (record.sources?.[0]?.origin ?? "staedel");
}

export function recordDetails(item, record) {
  return record.details ?? [{
    text: record.detail,
    sources: record.sources ?? [{ url: item.source, title: "Im Städel-Katalog nachlesen", origin: "staedel" }]
  }];
}

export function recordSources(item, record) {
  const sources = recordDetails(item, record).flatMap(detail => detail.sources);
  return [...new Map(sources.map(source => [source.url, source])).values()];
}
