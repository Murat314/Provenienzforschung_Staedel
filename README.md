# Die Bedeutung der drei Punkte

Ein interaktiver, ontologiebasierter Wissensgraph zu Provenienzlücken in der Digitalen Sammlung des Städel Museums in Frankfurt am Main. Der Pilot umfasst **vier Werke und 25 Aussagen und Recherchehinweise**. Er verbindet die veröffentlichte Objektgeschichte mit ergänzenden Quellen und macht offene Recherchefragen sichtbar.

**Exposé.** [PDF](docs/Expose_Staedel_Provenienzluecken.pdf) · [Bearbeitbare Word-Datei](docs/Expose_Staedel_Provenienzluecken.docx)

**Forschungsnotiz zu *Eisgang* und *Der Schlaf*.** [PDF](docs/Forschungsnotiz_Staedel_Quellenrecherche.pdf) · [Bearbeitbare Word-Datei](docs/Forschungsnotiz_Staedel_Quellenrecherche.docx)

**Pilotdaten.** [RDF/Turtle](data/staedel-provenienz-pilot.ttl) · [JSON](data/staedel-provenienz-pilot.json)

## Warum dieses Projekt?

In der Digitalen Sammlung des Städel stehen drei Punkte für eine Überlieferungslücke. Veröffentlichte Objektgeschichten enthalten außerdem ungefähre Datierungen, vermutete Vorgänge und ausdrücklich ungeklärte Sachverhalte. Diese Unterschiede entscheiden darüber, wie präzise sich ein nächster Rechercheschritt formulieren lässt. [Konventionen der Digitalen Sammlung](https://sammlung.staedelmuseum.de/de/konzept)

Bei Kirchners *Akt im Atelier* hält das Städel eine Übergabe in Verwahrung um 1941 für wahrscheinlich. Die Eigentumsverhältnisse zum Zeitpunkt des Depositums bleiben laut Erläuterungstext ungeklärt. Der Graph erfasst beide Aussagen mit ihrem jeweiligen Status. Daraus ergibt sich die Frage, wer zu diesem Zeitpunkt Eigentümer des Werkes war. [Werkdatensatz im Städel-Katalog](https://sammlung.staedelmuseum.de/de/werk/akt-im-atelier)

**Forschungsfrage.** Welche Arten von Nichtwissen lassen sich aus den veröffentlichten Besitzgeschichten rekonstruieren, und wie häufig reichen die verfügbaren Angaben für eine konkrete, überprüfbare Recherchefrage?

## Mehrwert gegenüber dem Städel-Katalog

Der Städel-Katalog dokumentiert die Werkgeschichten, kennzeichnet Lücken und ungesicherte Angaben und bietet einen Metadatenexport. Der Graph ergänzt diese Grundlage um **einzeln abfragbare Aussagen mit Quellen und einer Kennzeichnung, was genau unsicher bleibt**. [Katalogkonventionen](https://sammlung.staedelmuseum.de/de/konzept) · [OAI-Schnittstelle](https://sammlung.staedelmuseum.de/de/oai/guide)

- **Quellen direkt vergleichen.** Ein Knoten kann mehrere Belege bündeln. So lässt sich beim *Eisgang* der Archivverweis auf das Kaufangebot von 1931 direkt mit dem Städel-Bericht über den Besitz bis Dezember 1931 verbinden.
- **Unsicherheit sichtbar halten.** Graph und Zeitleiste unterscheiden eine dokumentierte Angabe, eine spätere Erinnerung und die offene Zuordnung eines historischen Eintrags zu einem konkreten Werk. Die jeweilige Quelle bleibt am Knoten verfügbar.
- **Dieselbe Frage an mehrere Werke stellen.** Mit RDF und SPARQL lassen sich etwa alle Lücken mit formulierten Recherchefragen und Quellen anzeigen. Im Pilot haben zwei der vier markierten Lücken sowohl eine vorhergehende als auch eine nachfolgende Katalogstation als Anhaltspunkt. Bei den anderen beiden liegt nur eine nachfolgende Station vor. [Pilotdaten](data/staedel-provenienz-pilot.json)

## Historischer Erkenntnisgewinn im Pilot

Die ergänzende Quellenrecherche hat Angaben gefunden, die über die bisherigen Pilotdaten hinausgehen. Bei *Eisgang* konkretisieren sie die Chronologie. Bei *Der Schlaf* ergibt sich eine überprüfbare Spur zur Identität des Werks.

| Werk | Befund | Quelle und Einordnung |
| --- | --- | --- |
| *Eisgang*, 1931 | Fritz Neuberger bot das Gemälde der Berliner Nationalgalerie an. Die Galerie lehnte ab. Das Städel gibt Neubergers Besitz bis mindestens Dezember 1931 als nachweisbar an. | Der veröffentlichte [Aktenverweis](https://max-beckmann.org/research/primaerquellen/b-zentralarchiv-i-ng-0933-angebote-von-gemaelden-1931) nennt Zentralarchiv SMB, I/NG 0933, Blatt 676–677. Der Wortlaut der Originalblätter bleibt zu prüfen. [Städel-Bericht](https://stories.staedelmuseum.de/de/max-beckmanns-eisgang-bleibt-im-staedel) |
| *Eisgang*, 1939 und 1952 | Der Sohn der Neubergers erinnerte sich später, dass das Gemälde bei seiner Emigration 1939 noch bei seinen Eltern war. Für 1952 nennt der Städel-Bericht Frankfurter Privatbesitz. | Die Erinnerung liefert einen Hinweis innerhalb der Lücke. Der Übergang aus dem Besitz der Neubergers und der Name der Privatsammlung von 1952 bleiben offen. [Städel-Bericht](https://stories.staedelmuseum.de/de/max-beckmanns-eisgang-bleibt-im-staedel) |
| *Eisgang*, 1953 | Der im Objektdatensatz undatierte Verkauf über Hanna Bekker vom Rath an Alfred Mieth lässt sich auf 1953 datieren. Das Werkverzeichnis führt Mieth bis 1967 und danach Wiesbadener Privatbesitz bis 1994 an. | [Städel-Objektdatensatz](https://sammlung.staedelmuseum.de/de/werk/eisgang) · [Beckmann-Werkverzeichnis, Nr. 224](https://max-beckmann.org/gemaelde/224-eisgang) |
| *Der Schlaf* | Gustave Geffroy nennt eine Studie zu *Le Sommeil* bei H. Lerolle mit 65 × 81 cm. Das Städel nennt denselben Sammler und misst sein Gemälde mit 66,2 × 82,3 cm. | Mehrere ähnlich betitelte Werke sind im Pariser Ausstellungskatalog von 1907 verzeichnet. Die Zuordnung zu Geffroys Studie bleibt offen. [Quellenvergleich in der Forschungsnotiz](docs/Forschungsnotiz_Staedel_Quellenrecherche.pdf) |

## Methodik

1. **Quellen lesen.** Für den Pilot wurden vier Werkseiten gezielt ausgewählt. Ausgewertet wurden die veröffentlichte Objektgeschichte, erläuternde Städel-Texte und ergänzende Quellen wie das Beckmann-Werkverzeichnis und historische Kataloge. Die Einträge im Datensatz paraphrasieren die Befunde und verlinken die jeweiligen Belege.
2. **Aussagen kodieren.** Jede Aussage erhält eine Werkreferenz, einen Status, eine Zeitangabe und mindestens eine Quelle. Die sechs Statuswerte sind dokumentierte Angabe, Überlieferungslücke, Hypothese, ausdrücklich offene Angabe, spätere Erinnerung und offene Werkzuordnung. Die Zeitangabe kann sich auf ein Ereignis oder auf den in einer späteren Aussage erinnerten Zeitpunkt beziehen.
3. **Ereignistypen verknüpfen.** CIDOC CRM unterscheidet die Übertragung rechtlichen Eigentums (`E8 Acquisition`) vom Wechsel der Verwahrung (`E10 Transfer of Custody`). Der Export verknüpft den passenden Ereignistyp mit der publizierten Aussage. So bleibt eine hypothetische Übergabe auch im RDF-Modell als Hypothese erkennbar. VISU und PROV-A liefern den methodischen Bezug für die Modellierung und Abfrage unvollständiger Provenienzdaten. [CIDOC CRM](https://cidoc-crm.org/sites/default/files/Documents/cidoc_crm_version_7.1.3.html) · [VISU](https://nbn-resolving.org/urn:nbn:de:0074-3602-3) · [PROV-A](https://doi.org/10.17175/2025_012)
4. **Recherchefragen begründen.** Bei geeigneten Fällen sind offene Fragen und die in den Quellen genannten Anhaltspunkte erfasst. Die Reihenfolge im Datensatz richtet sich nach den Stationen der Objektgeschichte. Die exakten Grenzen eines historischen Zeitraums können offenbleiben.

Die **geplante Hauptuntersuchung** umfasst 20 bis 30 vor 1946 entstandene Gemälde mit dokumentiertem Zugang ab 1933. Sie soll anhand einer manuell ausgewerteten Teilstichprobe vergleichen, welche offenen Punkte eine Suche nach Katalogmarkierungen und welche eine Abfrage im Wissensgraphen identifiziert. Als überprüfbar gilt eine Frage, wenn sie den offenen Punkt benennt, mindestens einen zeitlichen oder personellen Anhaltspunkt enthält und sich auf eine Katalogstelle zurückführen lässt. Die vier Pilotfälle dienen der Entwicklung des Modells. Aus dieser gezielten Auswahl lassen sich keine Häufigkeiten für die Gesamtsammlung ableiten. Eine dokumentierte Lücke allein erlaubt keine Aussage über einen NS-verfolgungsbedingten Entzug.

## Pilotwerke

| Werk | Schwerpunkt der Fallstudie |
| --- | --- |
| [Max Beckmann, *Eisgang*](https://sammlung.staedelmuseum.de/de/werk/eisgang) | Abgelehntes Angebot 1931, spätere Erinnerung an 1939 und datierter Verkauf 1953 |
| [Ernst Ludwig Kirchner, *Akt im Atelier*](https://sammlung.staedelmuseum.de/de/werk/akt-im-atelier) | Wahrscheinliche Verwahrung um 1941 und ausdrücklich ungeklärtes Eigentum |
| [Eugène Carrière, *Der Schlaf*](https://sammlung.staedelmuseum.de/de/werk/der-schlaf) | Mögliche frühe Spur zu Lerolle und offene Zuordnung der historischen Studie |
| [Ernst Ludwig Kirchner, *Bildnis Dr. Carl Hagemann*](https://sammlung.staedelmuseum.de/de/werk/bildnis-dr-carl-hagemann) | Depositum 1941 und Schenkung 1955 als getrennte Vorgänge |

## Technologie und lokaler Start

Die Anwendung verwendet HTML, CSS und JavaScript-Module. Das Canvas zeichnet die Verbindungen. Die Knoten sind HTML-Schaltflächen, die sich per Tastatur auswählen lassen. Eine Zeitleiste bietet dieselben Aussagen in Listenform. Filter, Knotendetails und Downloads laufen im Browser. Für den lokalen Betrieb genügt ein statischer HTTP-Server.

```bash
git clone https://github.com/Murat314/Provenienzforschung_Staedel.git
cd Provenienzforschung_Staedel
python3 -m http.server 8000 --bind 127.0.0.1
```

Die Website erreichst du unter [http://127.0.0.1:8000/dist/](http://127.0.0.1:8000/dist/).

| Pfad | Inhalt |
| --- | --- |
| [`dist/`](dist/) | Website mit Graph, Zeitleiste, Methodik, Quellen und Werkabbildungen |
| [`dist/data.js`](dist/data.js) | Gemeinsame Datenquelle für die Website und die Exporte |
| [`dist/export.js`](dist/export.js) | Serialisierung nach RDF/Turtle und JSON |
| [`data/`](data/) | Direkt nutzbare Datenexporte |
| [`docs/`](docs/) | Exposé und Forschungsnotiz, jeweils als PDF und DOCX |
| [`scripts/export-data.mjs`](scripts/export-data.mjs) | Erzeugung der Datenexporte mit Node.js ab Version 22.7 |

Nach Änderungen in `dist/data.js` lassen sich beide Datenexporte mit folgendem Befehl aktualisieren.

```bash
node scripts/export-data.mjs
```

### Beispiel für eine SPARQL-Abfrage

Die Abfrage listet zu einer markierten Lücke die formulierte Recherchefrage und die Quellennachweise auf. Zu einer Aussage können mehrere Quellen gehören. Als Datenquelle dient [die Turtle-Datei](data/staedel-provenienz-pilot.ttl).

```sparql
PREFIX p: <urn:staedel-provenienz-pilot:vokabular:>
PREFIX dct: <http://purl.org/dc/terms/>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>

SELECT ?werk ?luecke ?frage ?quelle
WHERE {
  ?a a p:PublizierteAussage ;
     p:betrifftWerk ?werkId ;
     p:status p:luecke ;
     rdfs:label ?luecke ;
     p:recherchefrage ?frage ;
     dct:source ?quelle .
  ?werkId rdfs:label ?werk .
}
ORDER BY ?werk ?luecke
```

## Quellen und Bildnachweise

Die Quellen sind an den Aussagen sowie in der [Forschungsnotiz](docs/Forschungsnotiz_Staedel_Quellenrecherche.pdf) verlinkt. Die Ergebnisse beziehen sich auf vier gezielt ausgewählte Werke. Ob die Anwendung im Vergleich zur direkten Lektüre der Katalogseiten zu präziseren Recherchefragen führt, ist Gegenstand der geplanten Hauptuntersuchung. Die Anwendung ist ein eigenständiger Forschungspilot.

Die Werkabbildungen sind in den jeweiligen Katalogeinträgen als **Public Domain** gekennzeichnet. Bildnachweis: **Städel Museum, Frankfurt am Main**. Für *Eisgang* nennt der Katalog zusätzlich den Städelschen Museums-Verein e.V. und die Bundesrepublik Deutschland als Eigentümer. [Hinweise zur Nachnutzung](https://sammlung.staedelmuseum.de/de/konzept)
