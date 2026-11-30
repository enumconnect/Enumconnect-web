import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectById } from "@/features/projects";

export default async function ProjectDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = await getProjectById(id);
  if (!project) notFound();

  return (
    <div className="mx-auto max-w-[760px]">
      <Link href="/researcher/projects" className="text-sm font-bold text-[#000080] hover:underline">
        ← Your projects
      </Link>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <h1 className="m-0 text-[clamp(28px,4vw,36px)] font-extrabold text-[#000080]">
          {project.title}
        </h1>
        <span className="rounded-full bg-[#EFEFEF] px-3 py-1 text-sm font-bold capitalize text-[#575757]">
          {project.status}
        </span>
      </div>
      <p className="mt-2 text-sm text-[#575757]">{project.meta}</p>

      <section className="mt-6 grid gap-5 rounded-[24px] border border-[#D9DEE8] bg-white p-6 sm:grid-cols-2 sm:p-8">
        <div>
          <h2 className="m-0 text-sm font-bold text-[#575757]">Response target</h2>
          <p className="mb-0 mt-2 text-xl font-extrabold text-[#1a1a1a]">
            {project.targetResponses}
          </p>
        </div>
        <div>
          <h2 className="m-0 text-sm font-bold text-[#575757]">Fieldwork locations</h2>
          <p className="mb-0 mt-2 text-base font-bold text-[#1a1a1a]">
            {project.locationState} · {project.locationLgas.join(", ")}
          </p>
        </div>
        <div className="sm:col-span-2">
          <h2 className="m-0 text-sm font-bold text-[#575757]">Description</h2>
          <p className="mb-0 mt-2 whitespace-pre-wrap text-sm leading-6 text-[#424242]">
            {project.description || "No description added."}
          </p>
        </div>
        <div className="sm:col-span-2">
          <p className="m-0 border-t border-[#E4E8F0] pt-4 text-sm text-[#575757]">
            No submissions or payment activity is available yet.
          </p>
        </div>
      </section>
    </div>
  );
}
