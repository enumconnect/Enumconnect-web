/**
 * Screen 7 — Dispute: Household 31
 * Visit: /researcher/projects/household-water-use-survey/dispute/household-31
 *
 * TODO: connect API — fetch real dispute data using householdId
 */
import { DisputePage } from "@/features/messages/components/DisputePage";
import { routes } from "@/features/dashboard/lib/routes";

export default async function DisputePageRoute({
  params,
}: {
  params: Promise<{ householdId: string }>;
}) {
  const { householdId } = await params;

  const householdLabel = householdId
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <DisputePage
      householdLabel={householdLabel}
      projectTitle="Household water use survey"
      enumeratorName="Chinedu O."
      caseNumber="ENC-D-0042"
      backHref={routes.messageThread("chinedu-household-31")}
      steps={[
        { label: "Dispute raised", date: "Wed 3 Dec",          status: "done" },
        { label: "Under review",   date: "Started Wed 3 Dec",  status: "active" },
        { label: "Decision",       date: "Expected by Mon 8 Dec", status: "upcoming" },
      ]}
      yourSide="The visit was recorded in Hotoro South, outside the two LGAs in the project."
      enumeratorSide="The phone's location was wrong that afternoon. The house is on Kawo road, inside Nassarawa."
      reviewItems={[
        "The answers and visit duration",
        "Recorded location and time",
        "Your project area and instructions",
        "Messages between you both",
      ]}
    />
  );
}
