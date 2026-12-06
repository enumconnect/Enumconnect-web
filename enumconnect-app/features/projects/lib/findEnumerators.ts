import type { Enumerator } from "@/features/projects/data/enumerators";

export type Filters = {
  state: string;
  lgas: string[];
  includeNearby: boolean;
  languages: string[];
  types: string[];
  experience: string;
  available: string;
};

export const NO_FILTERS: Filters = {
  state: "",
  lgas: [],
  includeNearby: false,
  languages: [],
  types: [],
  experience: "",
  available: "",
};

export const SORTS = ["Best match", "Highest rated", "Most projects", "Nearest"] as const;
export type Sort = (typeof SORTS)[number];
export const EXPERIENCE_OPTIONS = ["1+ projects", "5+ projects", "10+ projects"];

export function matches(e: Enumerator, f: Filters, ignoreLga = false) {
  if (f.state && e.state !== f.state) return false;
  if (!ignoreLga && f.lgas.length > 0) {
    const inLga = f.lgas.includes(e.lga);
    const near = f.includeNearby && e.distanceKm !== undefined && e.distanceKm <= 15;
    if (!inLga && !near) return false;
  }
  if (f.languages.length > 0 && !e.languages.some((l) => f.languages.includes(l))) return false;
  if (f.types.length > 0 && !e.fieldworkTypes.some((t) => f.types.includes(t))) return false;
  if (f.experience && e.projects < Number.parseInt(f.experience, 10)) return false;
  if (f.available && e.busy) return false;
  return true;
}

const score = (e: Enumerator) => e.similarDone * 3 + (e.rating ?? 4.2) * 2 + e.projects * 0.1 + (e.isNew ? 3 : 0);

export function sortList(list: Enumerator[], sort: Sort) {
  const a = [...list];
  if (sort === "Highest rated") a.sort((x, y) => (y.rating ?? 0) - (x.rating ?? 0));
  else if (sort === "Most projects") a.sort((x, y) => y.projects - x.projects);
  else if (sort === "Nearest") a.sort((x, y) => (x.distanceKm ?? 0) - (y.distanceKm ?? 0));
  else a.sort((x, y) => score(y) - score(x));
  return a;
}

export function lgaCounts(all: Enumerator[], f: Filters) {
  const counts: Record<string, number> = {};
  for (const e of all) if (matches(e, f, true)) counts[e.lga] = (counts[e.lga] ?? 0) + 1;
  return counts;
}