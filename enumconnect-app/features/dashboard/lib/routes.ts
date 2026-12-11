export const routes = {
  newProject: "/researcher/projects/new",
  profileEdit: "/researcher/profile/edit",
  payments: "/researcher/payments",
  howItWorks: "/#how-it-works",
  researcherGuide: "/guide/researchers",
  contact: "mailto:enumconnect@gmail.com",
  projectReview: (id: string) => `/researcher/projects/${id}/review`,
  main: "/dashboard",
} as const;