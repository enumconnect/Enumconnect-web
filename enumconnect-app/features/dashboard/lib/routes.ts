export const routes = {
  newProject: "/researcher/projects/new",
  profileEdit: "/researcher/profile/edit",
  profile: "/researcher/profile",
  payments: "/researcher/payments",
  howItWorks: "/#how-it-works",
  researcherGuide: "/guide/researchers",
  contact: "mailto:enumconnect@gmail.com",
 Researcer_review/pay

  // Project-scoped routes
  projectReview: (id: string) => `/researcher/projects/${id}/review`,
  enumeratorReview: (projectId: string, enumeratorId: string) =>
    `/researcher/projects/${projectId}/enumerators/${enumeratorId}/review`,
  rateTeam: (projectId: string) => `/researcher/projects/${projectId}/rate-team`,
  projectComplete: (projectId: string) => `/researcher/projects/${projectId}/complete`,
} as const;

  projectReview: (id: string) => `/researcher/projects/${id}/review`,
  main: "/dashboard",
} as const;
 main
