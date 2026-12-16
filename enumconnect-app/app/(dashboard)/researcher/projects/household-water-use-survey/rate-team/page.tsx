import { RateTeam } from "@/features/projects/components/RateTeam";
import type { RateTeamData } from "@/features/projects/types/fieldworkMonitoring";
import { routes } from "@/features/dashboard/lib/routes";

// TODO: connect API — replace stubData with:
//   const data = await getRateTeamData("household-water-use-survey");

const PROJECT_ID = "household-water-use-survey";

const stubData: RateTeamData = {
  projectId: PROJECT_ID,
  projectTitle: "Household water use survey",
  rateDeadline: "Mon 15 Dec",
  backHref: routes.projectReview(PROJECT_ID),
  closeProjectHref: routes.projectComplete(PROJECT_ID),
  enumerators: [
    {
      id: "ibrahim-m",
      name: "Ibrahim M.",
      initials: "IM",
      summaryLine: "40 of 40 approved · Nassarawa LGA",
      approvedCount: 40,
      totalCount: 40,
      rejectedCount: 0,
    },
    {
      id: "aisha-b",
      name: "Aisha B.",
      initials: "AB",
      summaryLine: "40 of 40 approved · Tarauni LGA",
      approvedCount: 40,
      totalCount: 40,
      rejectedCount: 0,
    },
    {
      id: "fatima-s",
      name: "Fatima S.",
      initials: "FS",
      summaryLine: "40 of 40 approved · Tarauni LGA",
      approvedCount: 40,
      totalCount: 40,
      rejectedCount: 0,
    },
    {
      id: "zainab-y",
      name: "Zainab Y.",
      initials: "ZY",
      summaryLine: "40 of 40 approved · Nassarawa LGA",
      approvedCount: 40,
      totalCount: 40,
      rejectedCount: 0,
    },
    {
      id: "chinedu-o",
      name: "Chinedu O.",
      initials: "CO",
      summaryLine: "39 of 40 approved · 1 rejected · Nassarawa LGA",
      approvedCount: 39,
      totalCount: 40,
      rejectedCount: 1,
    },
  ],
  // Aisha B. is pre-rated to match the Figma collapsed row
  savedRatings: [
    {
      enumeratorId: "aisha-b",
      overall: 5,
      quality: 5,
      onTime: 5,
      followedInstructions: 5,
      comment: "Thorough and efficient.",
      trusted: true,
    },
  ],
  // Ibrahim M. and Aisha B. already in trusted team per the Figma
  trustedTeamIds: ["aisha-b", "ibrahim-m"],
};

export default function RateTeamPage() {
  return <RateTeam data={stubData} />;
}
