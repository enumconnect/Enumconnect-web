import { Suspense } from "react";
import { connection } from "next/server";
import { getResearcher } from "@/features/dashboard";
import { FundProjectScreen } from "@/features/projects/components/FundProjectScreen";

export default function FundProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="grid min-h-[50vh] place-items-center text-[#575757]" role="status">
          Loading funding details...
        </div>
      }
    >
      <FundProjectContent params={params} />
    </Suspense>
  );
}

async function FundProjectContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();
  const { id } = await params;
  const researcher = await getResearcher();
  return <FundProjectScreen id={id} email={researcher.email} />;
}
