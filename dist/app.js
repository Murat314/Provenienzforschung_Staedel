import { bibliography, origins, recordDetails, recordOrigin, recordSources, states, works } from "./data.js";
import { jsonExport, turtleExport } from "./export.js";

const ui = {
  tabs: document.querySelector("#work-tabs"),
  panel: document.querySelector("#work-panel"),
  stage: document.querySelector("#stage"),
  edges: document.querySelector("#edges"),
  nodes: document.querySelector("#nodes"),
  timeline: document.querySelector("#timeline"),
  filters: document.querySelector("#filters"),
  count: document.querySelector("#record-count"),
  hint: document.querySelector("#graph-hint"),
  inspector: document.querySelector("#inspector-content"),
  acquisition: document.querySelector("#erwerb-eisgang"),
  views: [...document.querySelectorAll("[data-view]")]
};

const query = new URLSearchParams(location.search);
let work = works.find(item => item.id === query.get("werk")) ?? works[0];
let selected = work.records.some(record => record.id === query.get("knoten")) || query.get("knoten") === "werk"
  ? query.get("knoten") : work.focus;
let filter = Object.hasOwn(states, query.get("status")) ? query.get("status") : "alle";
let view = query.get("ansicht") === "zeitleiste" ? "timeline" : "graph";
let frame = 0;

function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content !== undefined) node.textContent = content;
  return node;
}

function button(className, content) {
  const node = element("button", className, content);
  node.type = "button";
  return node;
}

function externalLink(url, label, className) {
  const link = element("a", className, label);
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}

function originLabel(origin) {
  return element("span", "origin-label origin-" + origin, origins[origin].label);
}

function sourceLinks(sources, heading) {
  const group = element("div", "statement-sources");
  const list = element("ul");
  for (const source of sources) {
    const entry = element("li");
    entry.append(externalLink(source.url, source.title));
    if (heading) entry.append(originLabel(source.origin));
    list.append(entry);
  }
  if (heading) group.append(element("h4", "", heading));
  group.append(list);
  return group;
}

function dot() {
  const marker = element("span", "dot");
  marker.setAttribute("aria-hidden", "true");
  return marker;
}

function syncLocation() {
  const next = new URL(location.href);
  next.searchParams.set("werk", work.id);
  next.searchParams.set("knoten", selected);
  if (filter === "alle") next.searchParams.delete("status");
  else next.searchParams.set("status", filter);
  if (view === "timeline") next.searchParams.set("ansicht", "zeitleiste");
  else next.searchParams.delete("ansicht");
  history.replaceState(null, "", next);
}

function visibleRecords() {
  return filter === "alle" ? work.records : work.records.filter(record => record.status === filter);
}

function updateSelection() {
  const record = work.records.find(item => item.id === selected);
  for (const entry of document.querySelectorAll("[data-record]")) {
    const isSelected = selected === entry.dataset.record;
    entry.setAttribute("aria-pressed", String(isSelected));
    entry.classList.toggle("is-active", isSelected);
  }
  renderInspector(record);
  requestLayout();
}

function pickRecord(id) {
  selected = id;
  updateSelection();
  syncLocation();
}

function pickWork(id) {
  const next = works.find(item => item.id === id);
  if (!next || next === work) return;
  work = next;
  selected = next.focus;
  filter = "alle";
  render();
  syncLocation();
}

function makeTabs() {
  for (const item of works) {
    const tab = button("work-tab");
    tab.id = "tab-" + item.id;
    tab.dataset.work = item.id;
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", ui.panel.id);
    tab.append(element("span", "tab-title", item.title), element("span", "tab-artist", item.artist));
    tab.addEventListener("click", () => pickWork(item.id));
    tab.addEventListener("keydown", event => {
      const index = works.indexOf(item);
      const nextIndex = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: works.length - 1 }[event.key];
      if (nextIndex === undefined) return;
      event.preventDefault();
      const next = works[(nextIndex + works.length) % works.length];
      pickWork(next.id);
      document.getElementById("tab-" + next.id).focus();
    });
    ui.tabs.append(tab);
  }
}

function makeFilters() {
  for (const key of ["alle", ...Object.keys(states)]) {
    const state = states[key];
    const chip = button("filter" + (state ? " status-" + key : ""));
    chip.dataset.filter = key;
    if (state) {
      chip.append(dot());
      chip.title = state.description;
    }
    chip.append(document.createTextNode(state?.short ?? "Alle"));
    chip.addEventListener("click", () => {
      if (filter === key) return;
      filter = key;
      render();
      syncLocation();
    });
    ui.filters.append(chip);
  }
}

function renderInspector(record) {
  const status = record?.status ?? "werk";
  const state = states[status];
  const badge = element("div", "pill status-" + status);
  badge.append(dot(), document.createTextNode(state?.label ?? "Werk"));
  const badges = element("div", "inspector-badges");
  badges.append(badge);
  if (record) badges.append(originLabel(recordOrigin(record)));
  const nodes = [
    badges,
    element("h3", "", record?.label ?? work.title),
    element("p", "inspector-time", record?.time ?? (work.artist + " · " + work.year + " · " + work.inventory))
  ];
  if (record) {
    if (record.id === work.acquisition?.recordId) {
      const link = element("a", "acquisition-link", "Erwerbsereignis im Graphen ansehen");
      link.href = "#erwerb-eisgang";
      nodes.push(link);
    }
    for (const detail of recordDetails(work, record)) {
      const part = element("div", "statement-detail");
      if (record.details) part.append(originLabel(detail.sources[0].origin));
      part.append(element("p", "inspector-detail", detail.text), sourceLinks(detail.sources));
      nodes.push(part);
    }
  } else {
    nodes.push(element("p", "project-label", "Zusammenfassung des Projekts"),
      element("p", "inspector-detail", work.summary),
      externalLink(work.source, "Im Städel-Katalog nachlesen", "inspector-source"));
  }
  if (record?.question) {
    const question = element("div", "question");
    question.append(element("h4", "", "Recherchefrage des Projekts"), element("p", "", record.question));
    nodes.push(question);
  }
  if (record?.anchors) {
    const group = element("div", "anchors");
    const list = element("ol");
    for (const anchor of record.anchors) list.append(element("li", "", anchor));
    group.append(element("h4", "", "Anhaltspunkte in den Quellen"), list);
    nodes.push(group);
  }
  if (record?.note) {
    const note = element("div", "inspector-note");
    note.append(element("p", "project-label", "Einordnung des Projekts"), element("p", "", record.note));
    nodes.push(note);
  }
  if (record?.relatedSources) nodes.push(sourceLinks(record.relatedSources, "Weiterführende Quelle"));
  ui.inspector.replaceChildren(...nodes);
}

function makeRecordButton(record, timeline = false) {
  const node = button((timeline ? "timeline-entry" : "node") + " status-" + record.status);
  const origin = origins[recordOrigin(record)];
  node.dataset.record = record.id;
  node.setAttribute("aria-label", [record.label, record.time, states[record.status].label, origin.label].join(" · "));
  const metadata = element("span", "node-meta");
  metadata.append(element("span", "node-time", record.time));
  if (origin.short) metadata.append(element("span", "node-origin", origin.short));
  node.append(dot(), element("span", "node-title", record.label), metadata);
  node.addEventListener("click", () => pickRecord(record.id));
  return node;
}

function renderGraph(records) {
  const root = button("node node-root");
  root.dataset.record = "werk";
  root.setAttribute("aria-label", "Werk " + work.title);
  root.append(element("span", "node-title", work.title), element("span", "node-time", work.year));
  root.addEventListener("click", () => pickRecord("werk"));
  ui.nodes.replaceChildren(root, ...records.map(record => makeRecordButton(record)));
  if (!records.length) ui.nodes.append(element("p", "empty", "Für dieses Werk gibt es keine Angabe mit diesem Status."));
}

function renderTimeline(records) {
  const list = element("ol", "timeline-list");
  for (const record of records) {
    const entry = element("li");
    entry.append(makeRecordButton(record, true));
    list.append(entry);
  }
  if (!records.length) list.append(element("li", "", "Für dieses Werk gibt es keine Angabe mit diesem Status."));
  ui.timeline.replaceChildren(list);
}

function renderAcquisition(acquisition) {
  ui.acquisition.hidden = !acquisition;
  if (!acquisition) return;

  const heading = element("h3", "", "Eigentumsübertragung im CIDOC CRM");
  heading.id = "acquisition-heading";
  const eventNode = element("div", "acquisition-event");
  eventNode.append(element("span", "acquisition-type", "E8 Acquisition"), element("h4", "", acquisition.label));
  const relations = element("ul", "acquisition-relations");
  for (const relation of acquisition.relations) {
    const branch = element("li");
    const card = element("div", "acquisition-target");
    const code = relation.property.split("_")[0];
    const relationName = element("p", "acquisition-role", relation.role + " · " + code);
    card.append(relationName, element("h4", "", relation.target.label), sourceLinks(relation.sources, "Fundstellen"));
    branch.append(card);
    relations.append(branch);
  }
  ui.acquisition.replaceChildren(heading, eventNode, relations, element("p", "acquisition-question", acquisition.openQuestion));
}

function render() {
  const records = visibleRecords();
  if (selected !== "werk" && !records.some(record => record.id === selected)) {
    selected = records.find(record => record.id === work.focus)?.id ?? records[0]?.id ?? "werk";
  }
  for (const tab of ui.tabs.children) {
    const isActive = tab.dataset.work === work.id;
    tab.setAttribute("aria-selected", String(isActive));
    tab.tabIndex = isActive ? 0 : -1;
  }
  ui.panel.setAttribute("aria-labelledby", "tab-" + work.id);
  for (const toggle of ui.views) toggle.setAttribute("aria-pressed", String(toggle.dataset.view === view));
  for (const chip of ui.filters.children) chip.setAttribute("aria-pressed", String(chip.dataset.filter === filter));
  ui.count.textContent = records.length === work.records.length
    ? records.length + (records.length === 1 ? " Aussage" : " Aussagen")
    : records.length + " von " + work.records.length + " Aussagen";
  ui.stage.hidden = view !== "graph";
  ui.timeline.hidden = view !== "timeline";
  ui.hint.textContent = view === "graph"
    ? "Die Linien verbinden das Werk mit Aussagen und Recherchehinweisen."
    : "Die Reihenfolge richtet sich nach den Stationen der Objektgeschichte.";
  if (view === "graph") renderGraph(records);
  else if (selected === "werk" && records.length) selected = records[0].id;
  if (view === "timeline") renderTimeline(records);
  renderAcquisition(work.acquisition);
  updateSelection();
}

function requestLayout() {
  if (frame) cancelAnimationFrame(frame);
  frame = requestAnimationFrame(layoutGraph);
}

function layoutGraph() {
  frame = 0;
  if (ui.stage.hidden) return;
  const width = ui.stage.clientWidth;
  if (!width) return;
  const records = visibleRecords();
  const [root, ...nodes] = ui.nodes.querySelectorAll("[data-record]");
  if (!root) return;
  const compact = width < 525;
  const rows = Math.ceil(records.length / 2);
  const rowHeight = records.some(record => origins[recordOrigin(record)].short) ? 90 : 79;
  const height = compact ? Math.max(308, 109 + rows * rowHeight) : Math.max(344, rows * rowHeight + 62);
  ui.stage.style.setProperty("--stage-height", height + "px");
  const rootCenter = { x: width * 0.5, y: compact ? 43 : height * 0.5 };
  position(root, rootCenter, compact ? "56%" : "24%");
  const targets = nodes.map((node, index) => {
    const left = compact ? index % 2 === 0 : index < rows;
    const sideIndex = compact ? Math.floor(index / 2) : (left ? index : index - rows);
    const sideCount = left ? rows : records.length - rows;
    const point = {
      x: width * (compact ? (left ? 0.25 : 0.75) : (left ? 0.176 : 0.824)),
      y: compact ? 111 + sideIndex * rowHeight : 33 + (sideIndex + 1) * (height - 66) / (sideCount + 1)
    };
    position(node, point, compact ? "43.5%" : "28.5%");
    return { point, record: records[index], node };
  });
  drawEdges(width, height, rootCenter, targets, compact);
}

function position(node, point, width) {
  node.style.setProperty("--x", point.x + "px");
  node.style.setProperty("--y", point.y + "px");
  node.style.setProperty("--node-width", width);
}

function drawEdges(width, height, root, targets, compact) {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  ui.edges.width = Math.round(width * ratio);
  ui.edges.height = Math.round(height * ratio);
  const ctx = ui.edges.getContext("2d");
  if (!ctx) return;
  ctx.scale(ratio, ratio);
  for (const { point, record, node } of targets) {
    const selectedEdge = record.id === selected;
    ctx.beginPath();
    ctx.globalAlpha = selectedEdge ? 0.91 : 0.57;
    ctx.lineWidth = selectedEdge ? 1.8 : 1.2;
    ctx.strokeStyle = getComputedStyle(node).getPropertyValue("--status-color").trim();
    ctx.setLineDash(record.status === "dokumentiert" ? [] : [4, 4]);
    ctx.moveTo(root.x, root.y);
    if (compact) {
      // Keep mobile branches on the center spine so they remain visible between rows.
      ctx.bezierCurveTo(root.x, point.y - 22, root.x, point.y, point.x, point.y);
    } else {
      const bend = root.x + (point.x - root.x) * 0.53;
      ctx.bezierCurveTo(bend, root.y, bend, point.y, point.x, point.y);
    }
    ctx.stroke();
  }
}

function renderWorksAndSources() {
  const cards = document.querySelector("#work-cards");
  const sources = document.querySelector("#case-sources");
  const externalSources = new Map();
  for (const item of works) {
    const card = element("article", "work-card");
    const cover = element("div", "card-art " + item.id);
    const image = element("img");
    image.src = item.image;
    image.alt = item.alt;
    image.loading = "lazy";
    cover.append(image);
    const credit = element("p", "card-credit", "Städel Museum, Frankfurt am Main · Public Domain");
    const body = element("div", "card-body");
    const open = button("card-action", "Im Graphen öffnen");
    open.setAttribute("aria-label", item.title + " im Graphen öffnen");
    open.addEventListener("click", () => {
      pickWork(item.id);
      document.querySelector("#graph").scrollIntoView();
      document.getElementById("tab-" + item.id).focus({ preventScroll: true });
    });
    body.append(element("h3", "", item.title), element("p", "card-artist", item.artist + " · " + item.year),
      element("p", "card-summary", item.summary), open);
    card.append(cover, credit, body);
    cards.append(card);

    const source = element("li");
    source.append(externalLink(item.source, item.artist + " · " + item.title));
    source.append(element("p", "", item.inventory + " · Digitale Sammlung. Abbildung: " + item.credit));
    sources.append(source);

    for (const record of item.records) {
      for (const reference of [...recordSources(item, record), ...(record.relatedSources ?? [])]) {
        if (reference.origin === "extern") externalSources.set(reference.url, reference);
      }
    }
  }
  const externalList = document.querySelector("#external-sources");
  for (const source of externalSources.values()) {
    const entry = element("li");
    entry.append(externalLink(source.url, source.title));
    externalList.append(entry);
  }
  const referenceList = document.querySelector("#bibliography");
  for (const source of bibliography) {
    const entry = element("li");
    entry.append(externalLink(source.url, source.title), originLabel(source.origin), element("p", "", source.author + " · " + source.detail));
    referenceList.append(entry);
  }
}

function download(format) {
  const turtle = format === "turtle";
  const blob = new Blob([turtle ? turtleExport() : jsonExport()], { type: turtle ? "text/turtle;charset=utf-8" : "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "staedel-provenienz-pilot." + (turtle ? "ttl" : "json");
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
  document.getElementById("export-status").textContent = "Download gestartet.";
}

function changeNav() {
  const hash = !location.hash || location.hash === "#erwerb-eisgang" ? "#graph" : location.hash;
  for (const link of document.querySelectorAll(".nav a")) {
    const active = link.hash === hash;
    link.classList.toggle("is-current", active);
    if (active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}

makeTabs();
makeFilters();
renderWorksAndSources();
for (const toggle of ui.views) toggle.addEventListener("click", () => {
  if (view === toggle.dataset.view) return;
  view = toggle.dataset.view;
  render();
  syncLocation();
});
for (const control of document.querySelectorAll("[data-export]")) {
  control.addEventListener("click", () => download(control.dataset.export));
}
window.addEventListener("hashchange", changeNav);
if ("ResizeObserver" in window) new ResizeObserver(requestLayout).observe(ui.stage);
else window.addEventListener("resize", requestLayout);
changeNav();
render();
