# Die Bedeutung der drei Punkte

Ein interaktiver, ontologiebasierter Wissensgraph zu Provenienzlücken in der Digitalen Sammlung des Städel Museums in Frankfurt am Main. Der Pilot umfasst **vier Werke und 22 Katalogaussagen**. Er verbindet die veröffentlichte Objektgeschichte mit der jeweiligen Quelle und macht offene Recherchefragen sichtbar.

**Exposé.** [PDF](docs/Expose_Staedel_Provenienzluecken.pdf) · [Bearbeitbare Word-Datei](docs/Expose_Staedel_Provenienzluecken.docx)

**Pilotdaten.** [RDF/Turtle](data/staedel-provenienz-pilot.ttl) · [JSON](data/staedel-provenienz-pilot.json)

## Warum dieses Projekt?

In der Digitalen Sammlung des Städel stehen drei Punkte für eine Überlieferungslücke. Veröffentlichte Objektgeschichten enthalten außerdem ungefähre Datierungen, vermutete Vorgänge und ausdrücklich ungeklärte Sachverhalte. Diese Unterschiede entscheiden darüber, wie präzise sich ein nächster Rechercheschritt formulieren lässt. [Konventionen der Digitalen Sammlung](https://sammlung.staedelmuseum.de/de/konzept)

Bei Kirchners *Akt im Atelier* hält das Städel eine Übergabe in Verwahrung um 1941 für wahrscheinlich. Die Eigentumsverhältnisse zum Zeitpunkt des Depositums bleiben laut Erläuterungstext ungeklärt. Der Graph erfasst beide Aussagen mit ihrem jeweiligen Status. Daraus ergibt sich die Frage, wer zu diesem Zeitpunkt Eigentümer des Werkes war. [Werkdatensatz im Städel-Katalog](https://sammlung.staedelmuseum.de/de/werk/akt-im-atelier)

**Forschungsfrage.** Welche Arten von Nichtwissen lassen sich aus den veröffentlichten Besitzgeschichten rekonstruieren, und wie häufig reichen die verfügbaren Angaben für eine konkrete, überprüfbare Recherchefrage?

## Welchen Nutzen kann der Graph haben?

- **Provenienzforschung.** Offene Fragen lassen sich mit den zeitlichen oder personellen Anhaltspunkten und den jeweiligen Katalogquellen gemeinsam durchsuchen.
- **Vermittlung und Lehre.** Die Graphansicht und die Zeitleiste zeigen an konkreten Werken, wie sich Dokumentation, Hypothese und eine ausdrücklich offene Frage unterscheiden.
- **Digitale Sammlungsforschung.** Der RDF-Export unterstützt maschinenlesbare, quellengestützte Abfragen und einen Vergleich der Dokumentation über mehrere Werke hinweg.

## Methodik

1. **Quellen lesen.** Für den Pilot wurden vier Werkseiten gezielt ausgewählt. Ausgewertet wurden die veröffentlichte Objektgeschichte und, soweit einschlägig, der begleitende Erläuterungstext. Die Einträge im Datensatz sind Paraphrasen und verweisen auf die jeweilige Werkseite.
2. **Aussagen kodieren.** Jede Aussage erhält eine Werkreferenz, einen Status, eine Zeitangabe und die Quelle. Die vier Statuswerte sind dokumentierte Angabe, Überlieferungslücke, Hypothese und ausdrücklich offene Angabe. Eine ungefähre Datierung kann zusätzlich zum Status der eigentlichen Aussage erfasst werden.
3. **Ereignistypen verknüpfen.** CIDOC CRM unterscheidet die Übertragung rechtlichen Eigentums (`E8 Acquisition`) vom Wechsel der Verwahrung (`E10 Transfer of Custody`). Der Export verknüpft den passenden Ereignistyp mit der publizierten Aussage. So bleibt eine hypothetische Übergabe auch im RDF-Modell als Hypothese erkennbar. VISU und PROV-A liefern den methodischen Bezug für die Modellierung und Abfrage unvollständiger Provenienzdaten. [CIDOC CRM](https://cidoc-crm.org/sites/default/files/Documents/cidoc_crm_version_7.1.3.html) · [VISU](https://nbn-resolving.org/urn:nbn:de:0074-3602-3) · [PROV-A](https://doi.org/10.17175/2025_012)
4. **Recherchefragen begründen.** Bei geeigneten Fällen sind offene Fragen und die im Katalog genannten Anhaltspunkte erfasst. Die Reihenfolge im Datensatz orientiert sich an der Katalogdarstellung. Die exakten Grenzen eines historischen Zeitraums können offenbleiben.

Die **geplante Hauptuntersuchung** umfasst 20 bis 30 vor 1946 entstandene Gemälde mit dokumentiertem Zugang ab 1933. Sie soll anhand einer manuell ausgewerteten Teilstichprobe vergleichen, welche offenen Punkte eine Suche nach Katalogmarkierungen und welche eine Abfrage im Wissensgraphen identifiziert. Als überprüfbar gilt eine Frage, wenn sie den offenen Punkt benennt, mindestens einen zeitlichen oder personellen Anhaltspunkt enthält und sich auf eine Katalogstelle zurückführen lässt. Die vier Pilotfälle dienen der Entwicklung des Modells. Aus dieser gezielten Auswahl lassen sich keine Häufigkeiten für die Gesamtsammlung ableiten. Eine dokumentierte Lücke allein erlaubt keine Aussage über einen NS-verfolgungsbedingten Entzug.

## Pilotwerke

| Werk | Schwerpunkt der Fallstudie |
| --- | --- |
| [Max Beckmann, *Eisgang*](https://sammlung.staedelmuseum.de/de/werk/eisgang) | Markierte Lücke nach Fritz Neuberger und separat verzeichnete Vereinbarung mit seinen Erben |
| [Ernst Ludwig Kirchner, *Akt im Atelier*](https://sammlung.staedelmuseum.de/de/werk/akt-im-atelier) | Wahrscheinliche Verwahrung um 1941 und ausdrücklich ungeklärtes Eigentum |
| [Eugène Carrière, *Der Schlaf*](https://sammlung.staedelmuseum.de/de/werk/der-schlaf) | Lücke zwischen einem vermuteten Nachlass und einer datierten Auktion |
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
| [`docs/`](docs/) | Exposé als PDF und DOCX |
| [`scripts/export-data.mjs`](scripts/export-data.mjs) | Erzeugung der Datenexporte mit Node.js ab Version 22.7 |

Nach Änderungen in `dist/data.js` lassen sich beide Datenexporte mit folgendem Befehl aktualisieren.

```bash
node scripts/export-data.mjs
```

### Beispiel für eine SPARQL-Abfrage

Die Abfrage listet zu einer markierten Lücke die formulierte Recherchefrage und die Quellen-URL auf. Als Datenquelle dient [die Turtle-Datei](data/staedel-provenienz-pilot.ttl).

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

Die historischen Angaben beruhen auf den oben verlinkten Werkseiten der Digitalen Sammlung. Die Informationen im Projekt geben einen publizierten Forschungsstand wieder. Die Anwendung ist ein eigenständiger Forschungspilot.

Die Werkabbildungen sind in den jeweiligen Katalogeinträgen als **Public Domain** gekennzeichnet. Bildnachweis: **Städel Museum, Frankfurt am Main**. Für *Eisgang* nennt der Katalog zusätzlich den Städelschen Museums-Verein e.V. und die Bundesrepublik Deutschland als Eigentümer. [Hinweise zur Nachnutzung](https://sammlung.staedelmuseum.de/de/konzept)
