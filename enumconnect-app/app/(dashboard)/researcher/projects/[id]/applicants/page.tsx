import { ApplicantsScreen } from "@/features/projects/components/ApplicantsScreen";

export default async function ApplicantsPage({
  searchParams,
}: {
  searchParams: Promise<{ empty?: string }>;
}) {
  const { empty } = await searchParams;
  return <ApplicantsScreen empty={empty === "1"} />;
}