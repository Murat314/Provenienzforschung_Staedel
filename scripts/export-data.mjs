import { mkdir, writeFile } from "node:fs/promises";
import { jsonExport, turtleExport } from "../dist/export.js";

const dataDirectory = new URL("../data/", import.meta.url);
await mkdir(dataDirectory, { recursive: true });
await Promise.all([
  writeFile(new URL("staedel-provenienz-pilot.json", dataDirectory), jsonExport() + "\n"),
  writeFile(new URL("staedel-provenienz-pilot.ttl", dataDirectory), turtleExport())
]);
