import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { getResearcher } from "@/features/dashboard";

export default function ProfilePage() {
  return (
    <Suspense
      fallback={
        <div className="grid min-h-[50vh] place-items-center text-[#575757]" role="status">
          Loading your profile...
        </div>
      }
    >
      <ProfileContent />
    </Suspense>
  );
}

async function ProfileContent() {
  await connection();
  const researcher = await getResearcher();
  const initials = researcher.fullName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <>
      <Link
        href="/researcher/dashboard"
        className="text-[14px] font-bold text-[#000080] hover:underline"
      >
        ← Dashboard
      </Link>
      <div className="mt-5 grid items-start gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)]">
        <section className="rounded-[24px] border border-[#D9DEE8] bg-white p-6 sm:p-8">
          <div className="flex items-center gap-5">
            <span className="grid h-20 w-20 shrink-0 place-items-center rounded-full bg-[#2F9D63] text-[22px] font-bold text-white">
              {initials}
            </span>
            <div>
              <h1 className="m-0 text-[30px] font-extrabold text-[#000080]">
                {researcher.fullName}
              </h1>
              <p className="m-0 mt-1 text-[15px] text-[#575757]">Researcher</p>
            </div>
          </div>
          <dl className="mt-8 grid gap-5 border-t border-[#ECECEC] pt-6 sm:grid-cols-2">
            <ProfileDetail label="Email"          value={researcher.email} />
            <ProfileDetail label="Phone"          value={researcher.phone || "Not added"} />
            <ProfileDetail label="Institution"    value={researcher.institution || "Not added"} />
            <ProfileDetail label="Department"     value={researcher.profile.department || "Not added"} />
            <ProfileDetail label="Research level" value={researcher.profile.researchLevel || "Not added"} />
            <ProfileDetail label="Short bio"      value={researcher.profile.shortBio || "Not added"} />
          </dl>
          <Link
            href="/researcher/profile/edit"
            className="mt-8 inline-flex h-11 items-center rounded-lg bg-[#000080] px-5 text-[14px] font-bold text-white"
          >
            Edit profile
          </Link>
        </section>
        <aside className="rounded-[24px] border border-[#BFE3CF] bg-[#E8F5EE] p-6">
          <h2 className="m-0 text-[20px] font-extrabold text-[#1a1a1a]">
            Profile verification
          </h2>
          <p className="mb-0 mt-3 text-[15px] leading-6 text-[#575757]">
            Email verification and profile details help enumerators trust your
            projects.
          </p>
        </aside>
      </div>
    </>
  );
}

function ProfileDetail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[13px] font-bold text-[#575757]">{label}</dt>
      <dd className="mt-1 break-words text-[15px] text-[#1a1a1a]">{value}</dd>
    </div>
  );
}
