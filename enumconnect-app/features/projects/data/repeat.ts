export type HistoryMember = { initials: string; trusted: boolean };

export type HistoryProject = {
  id: string;
  title: string;
  status: string;
  meta: string;
  responses: string;
  onTime: string;
  disputes: string;
  paid: string;
  rating: string;
  team: HistoryMember[];
};

export const HISTORY_STATS = {
  completed: 1,
  completedNote: "Household water use survey",
  responses: 200,
  responsesNote: "All approved or resolved",
  trusted: 2,
  trustedNote: "Aisha B. and Ibrahim M.",
};

export const HISTORY: HistoryProject[] = [
  {
    id: "demo",
    title: "Household water use survey",
    status: "Closed",
    meta: "Kano · Nassarawa and Tarauni LGAs · 24 to 28 Nov 2026 · 5 enumerators",
    responses: "200 of 200",
    onTime: "5 of 5 enumerators",
    disputes: "1, resolved",
    paid: "₦110,000",
    rating: "4.8/5",
    team: [
      { initials: "IM", trusted: true },
      { initials: "AB", trusted: true },
      { initials: "FS", trusted: false },
      { initials: "CO", trusted: false },
      { initials: "ZY", trusted: false },
    ],
  },
];

export const REPEAT_PROJECT = {
  title: "Household water use survey",
  state: "Kano",
  enumerators: 5,
  pay: 20000,
  startDate: "2027-03-09",
  endDate: "2027-03-13",
  setup: [
    "Questionnaire: 18 questions, English and Hausa, consent step",
    "Areas: Nassarawa and Tarauni LGAs, Kano",
    "Rules: 40 households each, location on, photos of containers only",
    "Requirements: verified, Hausa speakers, household survey experience",
  ],
};

export type RepeatPerson = {
  id: string;
  name: string;
  initials: string;
  trusted: boolean;
  rating: number;
  last: string;
};

export const REPEAT_TEAM: RepeatPerson[] = [
  { id: "ibrahim", name: "Ibrahim M.", initials: "IM", trusted: true, rating: 4.7, last: "Rated 5/5 last time" },
  { id: "aisha", name: "Aisha B.", initials: "AB", trusted: true, rating: 4.8, last: "Rated 5/5 last time" },
  { id: "fatima", name: "Fatima S.", initials: "FS", trusted: false, rating: 4.6, last: "Rated 4/5 last time" },
  { id: "zainab", name: "Zainab Y.", initials: "ZY", trusted: false, rating: 4.3, last: "Rated 4/5 last time" },
];