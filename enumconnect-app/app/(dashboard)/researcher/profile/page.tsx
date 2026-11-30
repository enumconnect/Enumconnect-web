import Image from "next/image";
import Link from "next/link";
import { getResearcher } from "@/features/dashboard";

export default async function ResearcherProfilePage() {
  const researcher = await getResearcher();
  const { profile } = researcher;

  return (
    <div className="mx-auto max-w-[820px]">
      <Link href="/researcher/dashboard" className="text-sm font-bold text-[#000080] hover:underline">
        ← Dashboard
      </Link>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="m-0 text-[clamp(28px,4vw,36px)] font-extrabold text-[#000080]">
            Your profile
          </h1>
          <p className="mb-0 mt-2 text-sm text-[#575757]">
            This is the researcher information shown to enumerators.
          </p>
        </div>
        {researcher.status === "active" ? (
          <Link
            href="/researcher/profile/edit"
            className="inline-flex h-11 items-center rounded-lg bg-[#000080] px-5 text-sm font-bold text-white"
          >
            Edit profile
          </Link>
        ) : null}
      </div>

      <section className="mt-6 rounded-[24px] border border-[#D9DEE8] bg-white p-6 sm:p-8">
        <div className="flex items-center gap-4 border-b border-[#E4E8F0] pb-6">
          {profile.photoUrl ? (
            <Image
              src={profile.photoUrl}
              alt={`${researcher.fullName}'s profile`}
              width={72}
              height={72}
              unoptimized
              className="size-[72px] rounded-full object-cover"
            />
          ) : (
            <span className="grid size-[72px] place-items-center rounded-full bg-[#EEF0FF] text-xl font-bold text-[#000080]">
              {researcher.fullName.slice(0, 1).toUpperCase()}
            </span>
          )}
          <div>
            <h2 className="m-0 text-xl font-extrabold text-[#1a1a1a]">{researcher.fullName}</h2>
            <p className="mb-0 mt-1 text-sm text-[#575757]">{profile.institution || "Institution not provided"}</p>
          </div>
        </div>

        <dl className="m-0 grid gap-5 pt-6 sm:grid-cols-2">
          <ProfileValue label="Email" value={researcher.email} />
          <ProfileValue label="Phone (optional)" value={researcher.phoneNumber || "Not provided"} />
          <ProfileValue label="Research area" value={profile.researchArea || "Not provided"} />
          <ProfileValue label="Department" value={profile.department || "Not completed"} />
          <ProfileValue label="Research level" value={profile.researchLevel || "Not completed"} />
          <ProfileValue label="Fieldwork states" value={profile.fieldworkStates.join(", ") || "Not specified"} />
          <div className="sm:col-span-2">
            <ProfileValue label="Short bio" value={profile.shortBio || "Not completed"} />
          </div>
        </dl>
      </section>
    </div>
  );
}

function ProfileValue({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs font-bold uppercase tracking-wide text-[#575757]">{label}</dt>
      <dd className="mb-0 mt-1 whitespace-pre-wrap text-sm text-[#1a1a1a]">{value}</dd>
    </div>
  );
}
