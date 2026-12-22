/**
 * Screen 6 — Ask EnumConnect to decide
 * Visit: /researcher/projects/household-water-use-survey/ask-enumconnect/household-31
 *
 * TODO: connect API — fetch real project/household/enumerator data using householdId
 */
import { AskEnumConnectPage } from "@/features/messages/components/AskEnumConnectPage";
import { routes } from "@/features/dashboard/lib/routes";

const PROJECT_ID = "household-water-use-survey";

export default async function AskEnumConnectRoute({
  params,
}: {
  params: Promise<{ householdId: string }>;
}) {
  const { householdId } = await params;

  // Derive the display label from the slug, e.g. "household-31" → "Household 31"
  const householdLabel = householdId
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <AskEnumConnectPage
      projectTitle="Household water use survey"
      householdLabel={householdLabel}
      enumeratorName="Chinedu O."
      backHref={routes.messageThread("chinedu-household-31")}
      disputeHref={routes.disputePage(PROJECT_ID, householdId)}
    />
  );
}
