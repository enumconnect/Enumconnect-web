import { Suspense } from "react";
import { connection } from "next/server";
import { getResearcher } from "@/features/dashboard";
import { ProfileEditor } from "@/features/dashboard/components/ProfileEditor";

export default function ProfileEditPage() {
  return (
    <Suspense
      fallback={
        <div className="grid min-h-[50vh] place-items-center text-[#575757]" role="status">
          Loading your profile...
        </div>
      }
    >
      <ProfileEditContent />
    </Suspense>
  );
}

async function ProfileEditContent() {
  await connection();
  const researcher = await getResearcher();

  return <ProfileEditor researcher={researcher} />;
}
