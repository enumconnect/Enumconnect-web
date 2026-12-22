export const routes = {
  newProject: "/researcher/projects/new",
  profileEdit: "/researcher/profile/edit",
  profile: "/researcher/profile",
  payments: "/researcher/payments",
  messages: "/researcher/messages",
  help: "/researcher/help",
  dashboard: "/researcher/dashboard",
  howItWorks: "/#how-it-works",
  researcherGuide: "/guide/researchers",
  contact: "mailto:enumconnect@gmail.com",

  // Project-scoped routes
  projectReview: (id: string) => `/researcher/projects/${id}/review`,
  enumeratorReview: (projectId: string, enumeratorId: string) =>
    `/researcher/projects/${projectId}/enumerators/${enumeratorId}/review`,
  rateTeam: (projectId: string) => `/researcher/projects/${projectId}/rate-team`,
  projectComplete: (projectId: string) => `/researcher/projects/${projectId}/complete`,
researcher_messages
  reportProblem: "/researcher/help/report",

  // Message thread routes
  messageThread: (threadId: string) => `/researcher/messages/${threadId}`,
  askEnumConnect: (projectId: string, householdId: string) =>
    `/researcher/projects/${projectId}/ask-enumconnect/${householdId}`,
  disputePage: (projectId: string, householdId: string) =>
    `/researcher/projects/${projectId}/dispute/${householdId}`,
} as const;

} as const;
 main
