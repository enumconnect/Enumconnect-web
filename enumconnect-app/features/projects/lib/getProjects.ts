import "server-only";
import { createClient } from "@/lib/supabase/server";
import type { Project, ProjectStatus } from "../types";

type ProjectRow = {
  id: string;
  title: string;
  status: string;
  description: string | null;
  location_state: string;
  location_lgas: string[];
  start_date: string | null;
  end_date: string | null;
  target_responses: number;
};

const projectStatuses: ProjectStatus[] = [
  "draft",
  "recruiting",
  "active",
  "completed",
  "cancelled",
];

const projectColumns =
  "id, title, status, description, location_state, location_lgas, start_date, end_date, target_responses";

function displayDate(value: string) {
  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}

function toProject(row: ProjectRow): Project {
  if (!projectStatuses.includes(row.status as ProjectStatus)) {
    throw new Error(`Unknown project status: ${row.status}`);
  }

  const dateRange = row.start_date
    ? row.end_date
      ? `${displayDate(row.start_date)} to ${displayDate(row.end_date)}`
      : `From ${displayDate(row.start_date)}`
    : row.end_date
      ? `Until ${displayDate(row.end_date)}`
      : "Dates not set";

  return {
    id: row.id,
    title: row.title,
    status: row.status as ProjectStatus,
    description: row.description,
    locationState: row.location_state,
    locationLgas: row.location_lgas,
    startDate: row.start_date,
    endDate: row.end_date,
    targetResponses: row.target_responses,
    meta: `${row.location_state} · ${row.location_lgas.join(" and ")} · ${dateRange}`,
    detail: `Target: ${row.target_responses} responses`,
  };
}

export async function getProjects(): Promise<Project[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("projects")
    .select(projectColumns)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("projects lookup failed", error.code);
    throw new Error("Could not load projects");
  }

  return (data as ProjectRow[]).map(toProject);
}

export async function getProjectById(id: string): Promise<Project | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("projects")
    .select(projectColumns)
    .eq("id", id)
    .maybeSingle();

  if (error) {
    console.error("project lookup failed", error.code);
    throw new Error("Could not load project");
  }

  return data ? toProject(data as ProjectRow) : null;
}
