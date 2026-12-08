export const routes = {
  newProject: "/researcher/projects/new",
  profileEdit: "/researcher/profile/edit",
  profile: "/researcher/profile",
  payments: "/researcher/payments",
  howItWorks: "/#how-it-works",
  researcherGuide: "/guide/researchers",
  contact: "mailto:enumhubafrica@gmail.com",
  projectReview: (id: string) => `/researcher/projects/${id}/review`,
} as const;
