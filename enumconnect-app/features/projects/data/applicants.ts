import { getNigerianLgas } from "@/features/auth/lib/nigerianLocations";
import { ENUMERATORS, type Enumerator, type Stars } from "@/features/projects/data/enumerators";

export type Applicant = {
  id: string;
  name: string;
  initials: string;
  lga: string;
  languages: string[];
  rating: number | null;
  projects: number;
  completion: number | null;
  quote?: string;
  profileId?: string;
};

const norm = (s: string) => s.toLowerCase().replace(/(.)\1+/g, "$1");
const kano = getNigerianLgas("Kano");
const L = (name: string) => kano.find((x) => norm(x) === norm(name)) ?? name;

export const SLOTS = 5;
export const PAY = 20000;
export const CLOSES = "20 Nov";

export const APPLICANTS: Applicant[] = [
  { id: "ibrahim", name: "Ibrahim M.", initials: "IM", lga: L("Nassarawa"), languages: ["Hausa", "English"], rating: 4.7, projects: 24, completion: 96, quote: "I've done two household surveys in Tarauni and I know the area well.", profileId: "ibrahim" },
  { id: "aisha", name: "Aisha B.", initials: "AB", lga: L("Tarauni"), languages: ["Hausa", "English"], rating: 4.8, projects: 31, completion: 98, quote: "Experienced with water and sanitation surveys." },
  { id: "fatima", name: "Fatima S.", initials: "FS", lga: L("Tarauni"), languages: ["Hausa", "English", "Pidgin"], rating: 4.6, projects: 18, completion: 95, quote: "Available all 5 days and comfortable with evening visits." },
  { id: "chinedu", name: "Chinedu O.", initials: "CO", lga: L("Nassarawa"), languages: ["English", "Hausa", "Igbo"], rating: 4.4, projects: 9, completion: 100, quote: "Public health student, did my own field project last year.", profileId: "chinedu" },
  { id: "zainab", name: "Zainab Y.", initials: "ZY", lga: L("Nassarawa"), languages: ["Hausa", "English"], rating: 4.3, projects: 5, completion: 90 },
  { id: "yusuf", name: "Yusuf A.", initials: "YA", lga: L("Tarauni"), languages: ["Hausa", "English"], rating: null, projects: 0, completion: null, quote: "Just finished training. This would be my first project." },
  { id: "halima", name: "Halima K.", initials: "HK", lga: L("Nassarawa"), languages: ["Hausa", "English"], rating: 4.2, projects: 4, completion: 88 },
  { id: "musa", name: "Musa D.", initials: "MD", lga: L("Tarauni"), languages: ["Hausa"], rating: 4.1, projects: 3, completion: 100 },
  { id: "sani", name: "Sani A.", initials: "SA", lga: L("Tarauni"), languages: ["Hausa", "English"], rating: null, projects: 0, completion: null, quote: "New to EnumConnect and ready to learn.", profileId: "sani" },
];

function toProfile(a: Applicant): Enumerator {
  const count = a.rating !== null ? Math.max(3, Math.round(a.projects * 0.6)) : 0;
  const high = a.rating !== null ? Math.min(count, Math.round(count * (a.rating - 4))) : 0;
  return {
    id: a.id,
    name: a.name,
    initials: a.initials,
    state: "Kano",
    lga: a.lga,
    languages: a.languages,
    fieldworkTypes: ["Household survey"],
    rating: a.rating,
    ratingCount: count,
    projects: a.projects,
    onTime: a.completion,
    similarDone: Math.min(a.projects, 6),
    isNew: a.rating === null,
    quiz: a.rating === null ? 8 : undefined,
    about: a.quote ?? "Field enumerator based in Kano.",
    stars: [Math.max(0, high), Math.max(0, count - Math.max(0, high)), 0, 0, 0] as Stars,
    verification: ["Identity checked (NIN)", "Training passed"],
    recent: [],
  };
}

export function profileFor(a: Applicant): Enumerator {
  return (a.profileId ? ENUMERATORS.find((e) => e.id === a.profileId) : undefined) ?? toProfile(a);
}