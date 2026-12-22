import Link from "next/link";
import { MeterBar } from "@/components/ui/MeterBar";
import type { Project, ProjectStatus } from "../types";

const badge: Record<ProjectStatus, { label: string; cls: string }> = {
  active: { label: "Active", cls: "bg-[#E3F5EB] text-[#1B6A40]" },
  recruiting: {
    label: "Recruitment in progress",
    cls: "bg-[#E3F2FF] text-[#1558B0]",
  },
  draft: { label: "Draft", cls: "bg-[#EFEFEF] text-[#575757]" },
  completed: { label: "Completed", cls: "bg-[#EEF0FF] text-[#000080]" },
  cancelled: { label: "Cancelled", cls: "bg-[#EFEFEF] text-[#575757]" },
};

const action: Record<ProjectStatus, { label: string; primary?: boolean }> = {
  active: { label: "Open project", primary: true },
  recruiting: { label: "See applicants" },
  draft: { label: "Continue" },
  completed: { label: "Rate team" },
  cancelled: { label: "View" },
};

export function ProjectRow({ project }: { project: Project }) {
  const { title, status, meta, detail, progress } = project;
  const b = badge[status];
  const a = action[status];

  return (
 <Link
  href={
    status === "active"
      ? `/researcher/projects/${project.id}/review`
      : status === "recruiting"
        ? `/researcher/projects/${project.id}/applicants`
        : status === "completed"
          ? `/researcher/projects/${project.id}/complete`
          : `/researcher/projects/${project.id}`
  }
  className={`inline-flex shrink-0 items-center justify-center rounded-lg px-4 py-2.5 text-[13px] font-bold transition-colors sm:min-w-[110px] ${
    a.primary
      ? "bg-[#000080] text-white hover:bg-[#17179b]"
      : "border-2 border-[#000080] bg-white text-[#000080] hover:bg-[#F1F1FF]"
  }`}
>
  {a.label}
</Link>
  );
}
