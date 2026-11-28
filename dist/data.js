const museum = "https://sammlung.staedelmuseum.de/de/werk/";

export const states = {
  dokumentiert: { label: "Dokumentierte Angabe", short: "Dokumentiert", description: "Eine Angabe, die der Katalog ohne ausdrücklichen Unsicherheitsmarker aufführt." },
  luecke: { label: "Überlieferungslücke", short: "Lücke", description: "Der Katalog markiert einen fehlenden Abschnitt der Objektgeschichte mit drei Punkten." },
  hypothese: { label: "Hypothese", short: "Hypothese", description: "Der Katalog stellt eine historische Angabe als Vermutung oder Wahrscheinlichkeit dar." },
  offen: { label: "Ausdrücklich offen", short: "Offene Angabe", description: "Der Erläuterungstext benennt eine konkrete ungeklärte Frage, etwa zum Eigentum." }
};

export const works = [
  {
    id: "eisgang", artist: "Max Beckmann", title: "Eisgang", year: "1923", inventory: "Inv. 2169",
    source: museum + "eisgang", image: "./assets/eisgang.jpg",
    credit: "Städel Museum, Frankfurt am Main, Eigentum des Städelschen Museums-Vereins e.V. sowie der Bundesrepublik Deutschland.",
    alt: "Expressionistische Ansicht des Mains mit Eisschollen und dunkler Frankfurter Silhouette",
    focus: "luecke",
    summary: "Eine Lücke in der Besitzgeschichte und eine spätere Vereinbarung mit den Erben.",
    records: [
      {
        id: "neuberger", label: "Verkauf an Fritz Neuberger", time: "Vor 1928", status: "dokumentiert", eventType: "E8_Acquisition",
        detail: "Zinglers Kabinett für Kunst- und Bücherfreunde in Frankfurt verkaufte das Gemälde vor 1928 an den Frankfurter Sammler Fritz Neuberger.",
        note: "Der Katalog nennt 1928 als zeitliche Obergrenze für den Verkauf. Ein genaues Verkaufsdatum bleibt offen."
      },
      {
        id: "luecke", label: "Lücke nach Fritz Neuberger", time: "Zwischen zwei Katalogstationen", status: "luecke",
        detail: "Der Katalog markiert eine Überlieferungslücke nach der Station Fritz Neuberger und vor der nächsten genannten Privatsammlung. Ihr Bestand ist spätestens 1952 angegeben.",
        question: "Welche Zwischenstationen oder Eigentumswechsel lassen sich zwischen Fritz Neuberger und der später genannten Privatsammlung belegen?",
        anchors: ["Verkauf an Fritz Neuberger vor 1928", "Privatsammlung seit mindestens 1952"],
        note: "Die beiden Angaben sind Anhaltspunkte aus dem Katalog. Die tatsächlichen Grenzen der Lücke bleiben offen."
      },
      {
        id: "privat", label: "Privatsammlung", time: "Seit mindestens 1952", status: "dokumentiert",
        detail: "Die nächste Station im Städel-Katalog ist eine Privatsammlung. Der Katalog nennt sie seit mindestens 1952.",
        note: "Ein Name der Sammlung und eine frühere Datierung bleiben im Eintrag offen."
      },
      {
        id: "mieth", label: "Verkauf an Alfred Mieth", time: "Ohne Datum", status: "dokumentiert", eventType: "E8_Acquisition",
        detail: "Die Kunsthändlerin Hanna Bekker vom Rath in Frankfurt verkaufte das Bild an Alfred Mieth in Wiesbaden. Ein Datum führt der Katalog an dieser Stelle nicht auf."
      },
      {
        id: "nachlass", label: "Nachlass Alfred Mieth", time: "Ohne Datum", status: "dokumentiert",
        detail: "Der Werkdatensatz führt den Wiesbadener Nachlass Alfred Mieths als nächste Station auf."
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
    summary: "Eine markierte Lücke zwischen einem vermuteten Nachlass und einer datierten Auktion.",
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
  { title: "Konzept der Digitalen Sammlung", author: "Städel Museum", detail: "Kennzeichnung von Überlieferungslücken, ungesicherten Angaben und Bildnachnutzung.", url: "https://sammlung.staedelmuseum.de/de/konzept" },
  { title: "Forschung & Restaurierung", author: "Städel Museum", detail: "Provenienzforschung und Historisches Archiv des Museums.", url: "https://www.staedelmuseum.de/de/das-staedel/forschung-restaurierung" },
  { title: "PROV-A", author: "Fabio Mariani · 2025", detail: "Ein Werkzeug für strukturierte Provenienzdaten und Abfragen zu fehlenden Angaben.", url: "https://doi.org/10.17175/2025_012" },
  { title: "Introducing VISU", author: "Fabio Mariani · COMHUM 2022", detail: "Kategorien für Vagheit, Unvollständigkeit, Subjektivität und Unsicherheit in Provenienzangaben.", url: "https://nbn-resolving.org/urn:nbn:de:0074-3602-3" },
  { title: "CIDOC CRM", author: "ICOM CIDOC · Version 7.1.3", detail: "Referenzmodell für Kulturerbedaten. E8 beschreibt Eigentumsübertragung, E10 den Wechsel der Verwahrung.", url: "https://cidoc-crm.org/sites/default/files/Documents/cidoc_crm_version_7.1.3.html" },
  { title: "CRMinf", author: "CIDOC CRM", detail: "Erweiterung zur Beschreibung von Schlussfolgerungen und Argumentation.", url: "https://cidoc-crm.org/crminf" }
];
