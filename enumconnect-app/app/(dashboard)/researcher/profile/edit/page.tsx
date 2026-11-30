import { redirect } from "next/navigation";
import Link from "next/link";
import { getResearcher } from "@/features/dashboard";
import { ProfileEditForm } from "@/features/dashboard/components/ProfileEditForm";

export default async function EditResearcherProfilePage() {
  const researcher = await getResearcher();
  if (researcher.status === "suspended") {
    redirect("/researcher/dashboard");
  }

  return (
    <div>
      <Link
        href="/researcher/dashboard"
        className="text-sm font-bold text-[#000080] hover:underline"
      >
        ← My profile
      </Link>
      <h1 className="mb-2 mt-5 text-[clamp(28px,4vw,36px)] font-extrabold text-[#000080]">
        Complete your profile
      </h1>
      <p className="mb-6 mt-0 text-sm text-[#575757]">
        Enumerators see this information before they apply to your projects.
      </p>
      <ProfileEditForm
        initialProfile={researcher.profile}
        email={researcher.email}
        phoneNumber={researcher.phoneNumber}
      />
    </div>
  );
}
