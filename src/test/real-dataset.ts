import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { Dataset } from "@/lib/data/dataset";
import { editionSchema, eventSchema, examSchema, structureSchema } from "@/lib/data/schemas";

function readFolder(folder: string): unknown[] {
  const dir = join(process.cwd(), "data", folder);
  return readdirSync(dir)
    .filter((file) => file.endsWith(".json"))
    .flatMap((file) => {
      const value = JSON.parse(readFileSync(join(dir, file), "utf8")) as unknown;
      return Array.isArray(value) ? value : [value];
    });
}

/** The data folder as the site would see it, parsed with the site's own schemas (no signatures). */
export function realDataset(): Dataset {
  return {
    generatedAt: 1_700_000_000,
    exams: readFolder("exams").map((item) => examSchema.parse(item)),
    events: readFolder("events").map((item) => eventSchema.parse(item)),
    editions: readFolder("editions").map((item) => editionSchema.parse(item)),
    structures: readFolder("structures").map((item) => structureSchema.parse(item)),
  };
}
