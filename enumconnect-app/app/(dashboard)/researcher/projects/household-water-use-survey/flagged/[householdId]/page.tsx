import { FlaggedHousehold } from "@/features/projects/components/FlaggedHousehold";
import type { FlaggedHouseholdData } from "@/features/projects/types/fieldworkMonitoring";

// TODO: connect API — replace the stub below with a real fetch keyed to householdId:
//   const data = await getFlaggedHousehold("household-water-use-survey", householdId);

const PROJECT_SLUG = "household-water-use-survey";

function buildStub(householdId: string): FlaggedHouseholdData {
  return {
    householdNumber: 14,
    badgeLabel: "Needs a look",
    meta: "Household water use survey · Collected by Aisha B. · Tarauni LGA · Wed 26 Nov, 3:36 pm",
    backLabel: "Back to progress",
    backHref: `/researcher/projects/${PROJECT_SLUG}/review`,
    flagReasons: [
      {
        label: "Finished very fast",
        detail: "This took 4 minutes. Most households in this project take about 19 minutes.",
      },
    ],
    checks: [
      { label: "Consent was recorded", passed: true },
      { label: "All 18 questions answered", passed: true },
      { label: "Location is inside the project area", passed: true },
      { label: "Not a copy of another response", passed: true },
      { label: "Date and time look normal", passed: true },
    ],
    answers: [
      { questionNumber: 1,  question: "How many people live in this household?",             answer: "6" },
      { questionNumber: 4,  question: "Where does your household get most of its drinking water?", answer: "Water vendor (mai ruwa)" },
      { questionNumber: 5,  question: "How many minutes does it take to get water?",          answer: "15" },
      { questionNumber: 9,  question: "How do you store drinking water?",                    answer: "Covered plastic container" },
      { questionNumber: 13, question: "How much do you spend on water each week?",           answer: "₦3,500" },
    ],
    totalAnswers: 18,
    enumeratorName: "Aisha B.",
  };
}

export default async function FlaggedHouseholdPage({
  params,
}: {
  params: Promise<{ householdId: string }>;
}) {
  const { householdId } = await params;
  // TODO: connect API — replace buildStub with real data fetch
  const data = buildStub(householdId);
  return <FlaggedHousehold data={data} />;
}
