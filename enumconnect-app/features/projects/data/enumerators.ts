import { getNigerianLgas } from "@/features/auth/lib/nigerianLocations";

export type Stars = [number, number, number, number, number];
export type Recent = { title: string; meta: string; rating: number };

export type Enumerator = {
  id: string;
  name: string;
  initials: string;
  state: string;
  lga: string;
  distanceKm?: number;
  languages: string[];
  fieldworkTypes: string[];
  rating: number | null;
  ratingCount: number;
  projects: number;
  onTime: number | null;
  similarDone: number;
    isNew?: boolean;
  quiz?: number;
  busy?: boolean;
  invited?: string;
  saved?: boolean;
  savedNote?: string;
  about: string;
  stars: Stars;
  verification: string[];
  recent: Recent[];
};

const norm = (s: string) => s.toLowerCase().replace(/(.)\1+/g, "$1");
const kano = getNigerianLgas("Kano");
const L = (name: string) => kano.find((x) => norm(x) === norm(name)) ?? name;

export const PROJECT = {
  title: "Household water use survey",
  type: "Household survey",
  state: "Kano",
  sites: [L("Nassarawa"), L("Tarauni")],
  dates: "24 to 28 Nov",
  languages: ["Hausa", "English"],
};

export const LANGUAGE_OPTIONS = ["Hausa", "English", "Yoruba", "Igbo"];
export const TYPE_OPTIONS = ["Household survey", "Interviews", "Focus groups", "Health facility survey"];

const base = {
  about: "Field enumerator based in Kano with experience in household surveys.",
  stars: [4, 1, 0, 0, 0] as Stars,
  verification: ["Identity checked (NIN)", "Training passed"],
  recent: [] as Recent[],
  state: "Kano",
};

export const ENUMERATORS: Enumerator[] = [
  {
    ...base, id: "ibrahim", name: "Ibrahim Musa", initials: "IM", lga: L("Nassarawa"),
    languages: ["Hausa", "English"], fieldworkTypes: ["Household survey"],
    rating: 4.7, ratingCount: 21, projects: 25, onTime: 100, similarDone: 12,
    about: "OND in Statistics. Household and health surveys in Kano since 2024. Uses own Android phone and has a power bank for long field days.",
    stars: [17, 3, 1, 0, 0],
    verification: ["Identity checked (NIN)", "Qualifications checked (OND, Statistics)", "Training passed (9 of 10 on the quiz)", "Work history: 25 projects, 1 response sent back for correction, no disputes"],
    recent: [
      { title: "Household health survey", meta: "Kano · Mar 2026 · 120 responses", rating: 5.0 },
      { title: "Market prices study", meta: "Kano · Feb 2026 · 80 responses", rating: 4.7 },
    ],
  },
  {
    ...base, id: "aisha", name: "Aisha Yusuf", initials: "AY", lga: L("Tarauni"),
    languages: ["Hausa", "English"], fieldworkTypes: ["Household survey", "Interviews"],
    rating: 4.9, ratingCount: 14, projects: 16, onTime: 100, similarDone: 9, invited: "Invited 2 h ago",
    stars: [13, 1, 0, 0, 0],
  },
  {
    ...base, id: "chinedu", name: "Chinedu Okafor", initials: "CO", lga: L("Nassarawa"),
    languages: ["English", "Igbo", "Hausa"], fieldworkTypes: ["Household survey", "Focus groups"],
    rating: 4.6, ratingCount: 9, projects: 11, onTime: 91, similarDone: 6, saved: true, savedNote: "worked with you before",
    stars: [6, 3, 0, 0, 0],
  },
  {
    ...base, id: "fatima", name: "Fatima Bello", initials: "FB", lga: L("Gwale"), distanceKm: 12,
    languages: ["Hausa"], fieldworkTypes: ["Household survey"],
    rating: 4.8, ratingCount: 6, projects: 7, onTime: 100, similarDone: 4,
    stars: [5, 1, 0, 0, 0],
  },
  {
    ...base, id: "sani", name: "Sani Abdullahi", initials: "SA", lga: L("Tarauni"),
    languages: ["Hausa", "English"], fieldworkTypes: ["Household survey"],
    rating: null, ratingCount: 0, projects: 0, onTime: null, similarDone: 0, isNew: true, quiz: 8,
        stars: [0, 0, 0, 0, 0],
    about: "ND in Public Health. Joined EnumConnect in November 2026. Did door-to-door interviews for my final-year project in Tarauni. Uses own Android phone.",
    verification: ["Identity checked (NIN)", "Qualifications checked (ND, Public Health)", "Training passed on 10 Nov (8 of 10 on the quiz)"],
  },
  {
    ...base, id: "maryam", name: "Maryam Aliyu", initials: "MA", lga: L("Fagge"),
    languages: ["Hausa", "English"], fieldworkTypes: ["Household survey"],
    rating: 4.4, ratingCount: 5, projects: 6, onTime: 96, similarDone: 3,
    stars: [3, 2, 0, 0, 0],
  },
  {
    ...base, id: "usman", name: "Usman Danjuma", initials: "UD", lga: L("Kano Municipal"),
    languages: ["Hausa"], fieldworkTypes: ["Household survey"],
    rating: 4.2, ratingCount: 3, projects: 3, onTime: 100, similarDone: 1, busy: true,
    stars: [1, 2, 0, 0, 0],
  },
  {
    ...base, id: "grace", name: "Grace Nwosu", initials: "GN", lga: L("Dala"),
    languages: ["English", "Igbo", "Yoruba"], fieldworkTypes: ["Interviews"],
    rating: 4.5, ratingCount: 8, projects: 9, onTime: 98, similarDone: 0,
    stars: [5, 3, 0, 0, 0],
  },
];