import type { Draft } from "@/features/projects/lib/draft";

export const PUBLISHED_KEY = "enumconnect:published-project";

export type PublishedSummary = {
  title: string;
  state: string;
  lgas: string[];
  enumerators: number;
  closes: string;
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function closeDate(start: string, daysBefore = 4) {
  const [y, m, d] = start.split("-").map(Number);
  if (!y || !m || !d) return "";
  const t = new Date(Date.UTC(y, m - 1, d - daysBefore));
  return `${t.getUTCDate()} ${MONTHS[t.getUTCMonth()]} ${t.getUTCFullYear()}`;
}

export function summaryFrom(d: Draft): PublishedSummary {
  return {
    title: d.title,
    state: d.state,
    lgas: d.lgas,
    enumerators: d.enumerators,
    closes: closeDate(d.startDate),
  };
}