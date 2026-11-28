import { states, works } from "./data.js";

export function jsonExport() {
  return JSON.stringify({
    title: "Die Bedeutung der drei Punkte",
    scope: "Unterrichts- und Forschungspilot mit vier Werkseiten der Digitalen Sammlung des Städel Museums",
    states,
    works: works.map(({ image, ...details }) => details)
  }, null, 2);
}

export function turtleExport() {
  const q = value => JSON.stringify(value) + "@de";
  const lines = [
    "@prefix p: <urn:staedel-provenienz-pilot:vokabular:> .",
    "@prefix w: <urn:staedel-provenienz-pilot:werk:> .",
    "@prefix a: <urn:staedel-provenienz-pilot:aussage:> .",
    "@prefix schema: <https://schema.org/> .",
    "@prefix crm: <http://www.cidoc-crm.org/cidoc-crm/> .",
    "@prefix dct: <http://purl.org/dc/terms/> .",
    "@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .",
    "",
    "p:PublizierteAussage a rdfs:Class ; rdfs:label " + q("Publizierte Aussage") + " ."
  ];
  for (const [status, state] of Object.entries(states)) {
    lines.push("p:" + status + " rdfs:label " + q(state.label) + " ; rdfs:comment " + q(state.description) + " .");
  }
  for (const item of works) {
    lines.push("", "w:" + item.id + " a schema:VisualArtwork ;",
      "  rdfs:label " + q(item.title) + " ;",
      "  p:kuenstler " + q(item.artist) + " ;",
      "  p:entstehungszeit " + q(item.year) + " ;",
      "  dct:identifier " + q(item.inventory) + " ;",
      "  dct:source <" + item.source + "> .");
    for (const [index, record] of item.records.entries()) {
      const attributes = [
        "p:betrifftWerk w:" + item.id,
        "rdfs:label " + q(record.label),
        "p:status p:" + record.status,
        "p:katalogreihenfolge " + (index + 1),
        "p:zeitangabe " + q(record.time),
        "p:inhalt " + q(record.detail)
      ];
      const sources = record.sources ?? [{ url: item.source }];
      for (const source of sources) attributes.push("dct:source <" + source.url + ">");
      if (record.eventType) attributes.push("p:beschreibtEreignistyp crm:" + record.eventType);
      if (record.question) attributes.push("p:recherchefrage " + q(record.question));
      if (record.note) attributes.push("p:hinweis " + q(record.note));
      for (const anchor of record.anchors ?? []) attributes.push("p:anhaltspunkt " + q(anchor));
      lines.push("a:" + item.id + "-" + record.id + " a p:PublizierteAussage ;", "  " + attributes.join(" ;\n  ") + " .");
    }
  }
  return lines.join("\n") + "\n";
}
