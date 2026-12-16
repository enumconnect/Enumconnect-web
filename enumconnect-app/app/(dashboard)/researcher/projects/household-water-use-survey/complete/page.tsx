import { ProjectComplete } from "@/features/projects/components/ProjectComplete";
import type { ProjectCompleteData } from "@/features/projects/types/fieldworkMonitoring";

// TODO: connect API — replace stubData with:
//   const data = await getProjectCompleteData("household-water-use-survey");

const stubData: ProjectCompleteData = {
  projectId: "household-water-use-survey",
  projectTitle: "Household water use survey",
  closedDate: "5 Dec",
  stats: {
    approvedResponses:  { value: 200, caption: "of 200 needed" },
    enumeratorsPaid:    { value: 5,   caption: "₦100,000 in total" },
    rejectedResponses:  { value: 6,   caption: "Left out of the dataset" },
    totalSpent:         { value: "₦110,000", caption: "₦0 unused" },
  },
  completedStepper: [
    { label: "Published",     date: "2 Nov" },
    { label: "Team selected", date: "12 Nov" },
    { label: "Funded",        date: "20 Nov" },
    { label: "Fieldwork",     date: "21–28 Nov" },
    { label: "Review",        date: "29 Nov–3 Dec" },
    { label: "Paid out",      date: "4 Dec" },
    { label: "Closed",        date: "5 Dec" },
  ],
  datasetDescription:
    "200 approved responses from 5 enumerators. Each response has the GPS location, start and end time, and the enumerator who collected it. The 6 rejected responses are left out.",
  downloads: [
    {
      label: "Responses (CSV)",
      description: "For Excel, SPSS or Stata",
      sizeLabel: "1.2 MB",
    },
    {
      label: "Responses (Excel)",
      description: "One sheet per section",
      sizeLabel: "1.6 MB",
    },
    {
      label: "Photos and GPS map (ZIP)",
      description: "Photo answers and a map of every visit",
      sizeLabel: "48 MB",
    },
  ],
  financeSummary: {
    projectTitle: "Household water use survey",
    funded: 110_000,
    paidToEnumerators: 100_000,
    waitingApproval: 0,
    serviceFee: 10_000,
    remainderLabel: "Left over",
    remainder: 0,
  },
  projectOptions: [
    "Household water use survey",
    "Clinic exit interviews",
    "Market prices study",
  ],
  teamSize: 5,
};

export default function ProjectCompletePage() {
  return <ProjectComplete data={stubData} />;
}
