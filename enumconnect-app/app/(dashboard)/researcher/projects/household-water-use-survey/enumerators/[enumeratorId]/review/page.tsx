import { EnumeratorReview } from "@/features/projects/components/EnumeratorReview";
import type {
  EnumeratorReviewData,
  ResponseRow,
} from "@/features/projects/types/fieldworkMonitoring";
import { routes } from "@/features/dashboard/lib/routes";

// TODO: connect API — replace buildStub(enumeratorId) with:
//   const data = await getEnumeratorReviewData("household-water-use-survey", enumeratorId);

const PROJECT_ID = "household-water-use-survey";

function buildStub(enumeratorId: string): EnumeratorReviewData {
  // Map enumerator IDs to their details
  const enumerators: Record<
    string,
    Pick<EnumeratorReviewData, "enumeratorName" | "initials" | "statusLabel" | "meta">
  > = {
    "aisha-b": {
      enumeratorName: "Aisha B.",
      initials: "AB",
      statusLabel: "Ready to review",
      meta: "Household water use survey · Tarauni LGA · Submitted Fri 28 Nov, 4:10 pm",
    },
    "fatima-s": {
      enumeratorName: "Fatima S.",
      initials: "FS",
      statusLabel: "Ready to review",
      meta: "Household water use survey · Tarauni LGA · Submitted Thu 27 Nov, 2:45 pm",
    },
    "zainab-y": {
      enumeratorName: "Zainab Y.",
      initials: "ZY",
      statusLabel: "Ready to review",
      meta: "Household water use survey · Nassarawa LGA · Submitted Fri 28 Nov, 5:30 pm",
    },
  };

  const info = enumerators[enumeratorId] ?? enumerators["aisha-b"];

  return {
    enumeratorId,
    ...info,
    projectTitle: "Household water use survey",
    projectId: PROJECT_ID,
    backHref: routes.projectReview(PROJECT_ID),
    payPerResponse: 500, // ₦20,000 / 40 responses
    responses: ([
      { id: "r1",  householdNumber: 1,  area: "Tarauni",     timeTaken: "22 min", checkStatus: "pass" },
      { id: "r2",  householdNumber: 2,  area: "Tarauni",     timeTaken: "18 min", checkStatus: "pass" },
      { id: "r3",  householdNumber: 3,  area: "Unguwa Uku",  timeTaken: "20 min", checkStatus: "pass" },
      { id: "r4",  householdNumber: 14, area: "Unguwa Uku",  timeTaken: "4 min",  checkStatus: "flag_checked" },
      { id: "r5",  householdNumber: 15, area: "Unguwa Uku",  timeTaken: "17 min", checkStatus: "pass" },
      { id: "r6",  householdNumber: 16, area: "Gyadi-Gyadi", timeTaken: "21 min", checkStatus: "pass" },
      { id: "r7",  householdNumber: 17, area: "Gyadi-Gyadi", timeTaken: "19 min", checkStatus: "pass" },
      { id: "r8",  householdNumber: 18, area: "Gyadi-Gyadi", timeTaken: "23 min", checkStatus: "pass" },
      { id: "r9",  householdNumber: 19, area: "Tarauni",     timeTaken: "16 min", checkStatus: "pass" },
      { id: "r10", householdNumber: 20, area: "Tarauni",     timeTaken: "22 min", checkStatus: "pass" },
      { id: "r11", householdNumber: 21, area: "Unguwa Uku",  timeTaken: "18 min", checkStatus: "pass" },
      { id: "r12", householdNumber: 22, area: "Unguwa Uku",  timeTaken: "21 min", checkStatus: "pass" },
      { id: "r13", householdNumber: 23, area: "Gyadi-Gyadi", timeTaken: "20 min", checkStatus: "pass" },
      { id: "r14", householdNumber: 24, area: "Gyadi-Gyadi", timeTaken: "17 min", checkStatus: "pass" },
      { id: "r15", householdNumber: 25, area: "Tarauni",     timeTaken: "19 min", checkStatus: "pass" },
      { id: "r16", householdNumber: 26, area: "Tarauni",     timeTaken: "22 min", checkStatus: "pass" },
      { id: "r17", householdNumber: 27, area: "Unguwa Uku",  timeTaken: "20 min", checkStatus: "pass" },
      { id: "r18", householdNumber: 28, area: "Unguwa Uku",  timeTaken: "18 min", checkStatus: "pass" },
      { id: "r19", householdNumber: 29, area: "Gyadi-Gyadi", timeTaken: "23 min", checkStatus: "pass" },
      { id: "r20", householdNumber: 30, area: "Gyadi-Gyadi", timeTaken: "21 min", checkStatus: "pass" },
      { id: "r21", householdNumber: 31, area: "Hotoro",      timeTaken: "15 min", checkStatus: "pass" },
      { id: "r22", householdNumber: 32, area: "Hotoro",      timeTaken: "19 min", checkStatus: "pass" },
      { id: "r23", householdNumber: 33, area: "Tarauni",     timeTaken: "22 min", checkStatus: "pass" },
      { id: "r24", householdNumber: 34, area: "Tarauni",     timeTaken: "20 min", checkStatus: "pass" },
      { id: "r25", householdNumber: 35, area: "Unguwa Uku",  timeTaken: "17 min", checkStatus: "pass" },
      { id: "r26", householdNumber: 36, area: "Unguwa Uku",  timeTaken: "21 min", checkStatus: "pass" },
      { id: "r27", householdNumber: 37, area: "Gyadi-Gyadi", timeTaken: "18 min", checkStatus: "pass" },
      { id: "r28", householdNumber: 38, area: "Gyadi-Gyadi", timeTaken: "20 min", checkStatus: "pass" },
      { id: "r29", householdNumber: 39, area: "Hotoro",      timeTaken: "16 min", checkStatus: "pass" },
      { id: "r30", householdNumber: 40, area: "Hotoro",      timeTaken: "22 min", checkStatus: "pass" },
      ...Array.from({ length: 10 }, (_, i): ResponseRow => ({
        id: `r${31 + i}`,
        householdNumber: 41 + i,
        area: "Tarauni",
        timeTaken: `${18 + (i % 5)} min`,
        checkStatus: "pass",
      })),
    ] as ResponseRow[]).slice(0, 40),
    flagCheckedNotes: [
      {
        householdLabel: "Household 14",
        reply:
          'You asked Aisha about the short visit. She replied: "The respondent was in a hurry, so she answered quickly. All answers are hers."',
        // Links to the Aisha B. / Household 14 conversation thread
        conversationHref: routes.messageThread("aisha-household-14"),
      },
    ],
  };
}

export default async function EnumeratorReviewPage({
  params,
}: {
  params: Promise<{ enumeratorId: string }>;
}) {
  const { enumeratorId } = await params;
  // TODO: connect API — replace buildStub with real data fetch
  const data = buildStub(enumeratorId);
  return <EnumeratorReview data={data} />;
}
