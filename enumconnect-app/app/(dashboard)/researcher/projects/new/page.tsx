import { redirect } from "next/navigation";
import Link from "next/link";
import {
  createProjectAccess,
  getResearcher,
} from "@/features/dashboard";
import { CreateProjectForm } from "@/features/projects/components/CreateProjectForm";

export default async function NewProjectPage() {
  const researcher = await getResearcher();
  const access = createProjectAccess(researcher);

  if (access === "blocked") {
    redirect("/researcher/dashboard");
  }
  if (access === "needs-profile") {
    redirect("/researcher/profile/edit");
  }

  return (
    <div className="mx-auto max-w-[760px]">
      <Link href="/researcher/projects" className="text-sm font-bold text-[#000080] hover:underline">
        ← Your projects
      </Link>
      <h1 className="mb-2 mt-5 text-[clamp(28px,4vw,36px)] font-extrabold text-[#000080]">
        Create a project
      </h1>
      <p className="mb-6 mt-0 text-sm text-[#575757]">
        Add the basics now. This project will be saved as a draft.
      </p>
      <CreateProjectForm />
    </div>
  );
}
