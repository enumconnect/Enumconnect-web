import { Suspense } from "react";
import { connection } from "next/server";
import {
  CreateProjectButton,
  createProjectAccess,
  getResearcher,
  profileProgress,
} from "@/features/dashboard";
import {
  EmptyProjects,
  ProjectsPanel,
  getProjects,
  projectsPageFilters,
} from "@/features/projects";

export default function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ preview?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="grid min-h-[50vh] place-items-center text-[#575757]" role="status">
          Loading your projects...
        </div>
      }
    >
      <ProjectsContent searchParams={searchParams} />
    </Suspense>
  );
}

async function ProjectsContent({
  searchParams,
}: {
  searchParams: Promise<{ preview?: string }>;
}) {
  await connection();
  const { preview } = await searchParams;
  const researcher = await getResearcher();
  const projects =
    process.env.NODE_ENV === "development" && preview === "empty"
      ? []
      : await getProjects();
  const progress = profileProgress(researcher.profile);
  const access = createProjectAccess(researcher);

  return (
    <div className="-mt-7 mx-auto max-w-[1024px]">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="m-0 text-[clamp(28px,4vw,32px)] font-extrabold leading-[1.1] text-[#1a1a1a]">
            Your projects
          </h1>
          <p className="m-0 mt-2 text-[14px] text-[#575757]">
            All your projects in one place. Open one to see its team, progress
            and payments.
          </p>
        </div>
        <CreateProjectButton
          access={access}
          progress={progress}
          className="px-5 py-3 text-[14px]"
        />
      </div>

      <div className="mt-6">
        <ProjectsPanel
          projects={projects}
          filters={projectsPageFilters}
          title={`${projects.length} ${projects.length === 1 ? "project" : "projects"}`}
          empty={
            <EmptyProjects
              action={
                <CreateProjectButton
                  access={access}
                  progress={progress}
                  className="px-7 py-3.5 text-[16px]"
                />
              }
            />
          }
        />
      </div>
    </div>
  );
}
