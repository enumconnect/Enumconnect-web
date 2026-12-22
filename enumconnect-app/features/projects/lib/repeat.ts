export const REPEAT_KEY = "enumconnect:repeat-posted";

export type RepeatPosted = {
  title: string;
  dates: string;
  invited: { name: string; initials: string }[];
  openPlaces: number;
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function formatRange(start: string, end: string) {
  if (!start || !end) return "";
  const [ay, am, ad] = start.split("-").map(Number);
  const [by, bm, bd] = end.split("-").map(Number);
  return ay === by && am === bm
    ? `${ad} to ${bd} ${MONTHS[bm - 1]} ${by}`
    : `${ad} ${MONTHS[am - 1]} ${ay} to ${bd} ${MONTHS[bm - 1]} ${by}`;
}