import { SavedScreen } from "@/features/projects/components/SavedScreen";

export default async function SavedEnumeratorsPage({
  searchParams,
}: {
  searchParams: Promise<{ empty?: string }>;
}) {
  const { empty } = await searchParams;
  return <SavedScreen empty={empty === "1"} />;
}