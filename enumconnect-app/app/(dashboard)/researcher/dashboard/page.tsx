import { Suspense } from "react";
import { connection } from "next/server";
import {
  ActiveView,
  SuspendedView,
  WelcomeView,
  getDashboardSummary,
  getResearcher,
} from "@/features/dashboard";
import { getProjects } from "@/features/projects";

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <div
          className="grid min-h-[50vh] place-items-center text-[20px] font-bold text-[#000080]"
          role="status"
        >
          Loading your dashboard...
        </div>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}

async function DashboardContent() {
  await connection();
  const researcher = await getResearcher();

  if (researcher.status === "suspended") {
    return <SuspendedView fullName={researcher.fullName} />;
  }

  const [projects, summary] = await Promise.all([
    getProjects(),
    getDashboardSummary(),
  ]);

  if (projects.length === 0) {
    return <WelcomeView researcher={researcher} />;
  }

  return (
    <ActiveView
      researcher={researcher}
      projects={projects}
      summary={summary}
    />
  );
}
