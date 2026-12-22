export type SavedTeam = {
  id: string;
  name: string;
  members: string[];
  summary: string;
  last: string;
  rating: number;
};

export type SavedPerson = {
  id: string;
  name: string;
  initials: string;
  place: string;
  rating: number;
  worked: number;
};

export const SAVED_TEAMS: SavedTeam[] = [
  {
    id: "kano-water",
    name: "Kano water team",
    members: ["IM", "AY", "CO", "FB", "MS"],
    summary: "5 enumerators · Hausa, English · Kano",
    last: "Household water use survey · Nov 2026",
    rating: 4.8,
  },
  {
    id: "nsukka-market",
    name: "Nsukka market team",
    members: ["EN", "OC", "UA", "KE"],
    summary: "4 enumerators · Igbo, English · Enugu",
    last: "Market prices study · Oct 2026",
    rating: 4.6,
  },
];

export const SAVED_PEOPLE: SavedPerson[] = [
  { id: "ibrahim", name: "Ibrahim Musa", initials: "IM", place: "Nassarawa, Kano", rating: 4.7, worked: 2 },
  { id: "aisha", name: "Aisha Yusuf", initials: "AY", place: "Tarauni, Kano", rating: 4.9, worked: 1 },
  { id: "chinedu", name: "Chinedu Okafor", initials: "CO", place: "Nassarawa, Kano", rating: 4.6, worked: 1 },
  { id: "emeka", name: "Emeka Nwosu", initials: "EN", place: "Nsukka, Enugu", rating: 4.5, worked: 1 },
  { id: "oge", name: "Oge Chukwu", initials: "OC", place: "Nsukka, Enugu", rating: 4.8, worked: 1 },
  { id: "fatima", name: "Fatima Bello", initials: "FB", place: "Gwale, Kano", rating: 4.8, worked: 1 },
];