import { origins, recordDetails, recordOrigin, recordSources, states, works } from "./data.js";

export function jsonExport() {
  return JSON.stringify({
    title: "Die Bedeutung der drei Punkte",
    scope: "Unterrichts- und Forschungspilot mit vier Werkseiten der Digitalen Sammlung des Städel Museums",
    states,
    origins,
    works: works.map(({ image, records, ...workFields }) => ({
      ...workFields,
      records: records.map(record => ({
        ...record,
        detail: recordDetails(workFields, record).map(detail => detail.text).join(" "),
        origin: recordOrigin(record),
        sources: recordSources(workFields, record)
      }))
    }))
  }, null, 2);
}

function acquisitionTriples(item, quote) {
  const event = item.acquisition;
  const eventId = "ev:" + event.id;
  const triples = [];
  const attributes = ["a crm:" + event.type, "rdfs:label " + quote(event.label), "rdfs:comment " + quote(event.openQuestion)];
  for (const { property, sources, target } of event.relations) {
    const isWork = target.kind === "work";
    const targetId = (isWork ? "w:" : "n:") + target.id;
    attributes.push("crm:" + property + " " + targetId);
    const targetAttributes = ["a crm:" + target.type];
    if (!isWork) targetAttributes.push("rdfs:label " + quote(target.label));
    if (target.earliest) {
      targetAttributes.push("crm:P82a_begin_of_the_begin \"" + target.earliest + "\"^^xsd:dateTime");
      targetAttributes.push("crm:P82b_end_of_the_end \"" + target.latest + "\"^^xsd:dateTime");
    }
    triples.push(targetId + " " + targetAttributes.join(" ;\n  ") + " .");
    const references = sources.map(source => "dct:source <" + source.url + ">");
    triples.push("[ a rdf:Statement ;\n  " + ["rdf:subject " + eventId, "rdf:predicate crm:" + property,
      "rdf:object " + targetId, ...references].join(" ;\n  ") + " ] .");
  }
  return ["", eventId + " " + attributes.join(" ;\n  ") + " .", ...triples];
}

export function turtleExport() {
  const q = value => JSON.stringify(value) + "@de";
  const lines = [
    "@prefix p: <urn:staedel-provenienz-pilot:vokabular:> .",
    "@prefix w: <urn:staedel-provenienz-pilot:werk:> .",
    "@prefix a: <urn:staedel-provenienz-pilot:aussage:> .",
    "@prefix ev: <urn:staedel-provenienz-pilot:ereignis:> .",
    "@prefix n: <urn:staedel-provenienz-pilot:knoten:> .",
    "@prefix schema: <https://schema.org/> .",
    "@prefix crm: <http://www.cidoc-crm.org/cidoc-crm/> .",
    "@prefix dct: <http://purl.org/dc/terms/> .",
    "@prefix rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#> .",
    "@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .",
    "@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .",
    "",
    "p:PublizierteAussage a rdfs:Class ; rdfs:label " + q("Publizierte Aussage") + " ."
  ];
  for (const [status, state] of Object.entries(states)) {
    lines.push("p:" + status + " rdfs:label " + q(state.label) + " ; rdfs:comment " + q(state.description) + " .");
  }
  for (const [origin, value] of Object.entries(origins)) {
    lines.push("p:" + origin + " rdfs:label " + q(value.label) + " .");
  }
  for (const item of works) {
    lines.push("", "w:" + item.id + " a schema:VisualArtwork ;",
      "  rdfs:label " + q(item.title) + " ;",
      "  p:kuenstler " + q(item.artist) + " ;",
      "  p:entstehungszeit " + q(item.year) + " ;",
      "  dct:identifier " + q(item.inventory) + " ;",
      "  dct:source <" + item.source + "> .");
    for (const [index, record] of item.records.entries()) {
      const details = recordDetails(item, record);
      const attributes = [
        "p:betrifftWerk w:" + item.id,
        "rdfs:label " + q(record.label),
        "p:status p:" + record.status,
        "p:katalogreihenfolge " + (index + 1),
        "p:zeitangabe " + q(record.time),
        "p:inhalt " + q(details.map(detail => detail.text).join(" ")),
        "p:herkunft p:" + recordOrigin(record)
      ];
      for (const source of recordSources(item, record)) attributes.push("dct:source <" + source.url + ">");
      for (const source of record.relatedSources ?? []) attributes.push("dct:references <" + source.url + ">");
      for (const detail of record.details ?? []) {
        const sources = detail.sources.map(source => "dct:source <" + source.url + ">");
        attributes.push("p:teilangabe [ " + ["p:inhalt " + q(detail.text), "p:herkunft p:" + detail.sources[0].origin, ...sources].join(" ; ") + " ]");
      }
      if (record.eventType) attributes.push("p:beschreibtEreignistyp crm:" + record.eventType);
      if (item.acquisition?.recordId === record.id) attributes.push("p:beschreibtEreignis ev:" + item.acquisition.id);
      if (record.question) attributes.push("p:recherchefrage " + q(record.question));
      if (record.note) attributes.push("p:hinweis " + q(record.note));
      for (const anchor of record.anchors ?? []) attributes.push("p:anhaltspunkt " + q(anchor));
      lines.push("a:" + item.id + "-" + record.id + " a p:PublizierteAussage ;", "  " + attributes.join(" ;\n  ") + " .");
    }
    if (item.acquisition) lines.push(...acquisitionTriples(item, q));
  }
  return lines.join("\n") + "\n";
}
