"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeftIcon,
  CalendarIcon,
  CheckIcon,
  DownloadIcon,
  MessageIcon,
  PlusIcon,
} from "@/components/ui/Icons";
import { card, grayText } from "@/features/projects/components/WizardParts";
import type {
  EnumeratorDrawerData,
  EnumeratorProgressRow,
  EnumeratorSubmission,
  FieldworkMonitoringProps,
  ProjectHeader,
  ReviewStats,
  StepperStage,
  SubmissionStatus,
} from "@/features/projects/types/fieldworkMonitoring";
import { CancelProjectModal } from "./CancelProjectModal";
import { EnumeratorDrawer } from "./EnumeratorDrawer";
import { ProgressTab } from "./ProgressTab";
import { TeamTab } from "./TeamTab";

// ─── Shared style primitives ───────────────────────────────────────────────────

const chip = "rounded-md px-2 py-0.5 text-[11px] leading-4 font-semibold";

// ─── Tab definitions ───────────────────────────────────────────────────────────

type TabId = "progress" | "review" | "responses" | "team" | "details" | "messages";

type TabDef = {
  id: TabId;
  label: string;
  count?: number;
};

// ─── Tabs bar ──────────────────────────────────────────────────────────────────

function ProjectTabs({
  tabs,
  activeId,
  onSelect,
}: {
  tabs: TabDef[];
  activeId: TabId;
  onSelect: (id: TabId) => void;
}) {
  return (
    <div className="overflow-x-auto">
      <nav
        aria-label="Project sections"
        className="flex min-w-max gap-1 border-b border-[color:var(--color-border)]"
      >
        {tabs.map((t) => {
          const on = t.id === activeId;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => onSelect(t.id)}
              className={`relative flex items-center gap-1.5 whitespace-nowrap px-3 py-3 text-[14px] font-bold transition-colors ${
                on
                  ? "text-[color:var(--color-primary)] after:absolute after:inset-x-0 after:bottom-0 after:h-[2.5px] after:rounded-full after:bg-[color:var(--color-primary)]"
                  : "text-[color:var(--color-text-secondary)] hover:text-[color:var(--color-primary)]"
              }`}
            >
              {t.label}
              {t.count !== undefined && (
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[11px] leading-none font-bold ${
                    on
                      ? "bg-[color:var(--color-bg-selected)] text-[color:var(--color-primary)]"
                      : "bg-[color:var(--color-bg-subtle)] text-[color:var(--color-text-secondary)]"
                  }`}
                >
                  {t.count}
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
}

// ─── Stepper ───────────────────────────────────────────────────────────────────

function ProjectStepper({ stages }: { stages: StepperStage[] }) {
  return (
    <div className="overflow-x-auto">
      <ol
        aria-label="Project progress"
        className="flex min-w-max items-center gap-0"
      >
        {stages.map((stage, i) => {
          const isLast = i === stages.length - 1;
          return (
            <li key={stage.id} className="flex items-center">
              <div className="flex flex-col items-center">
                <span
                  className={`grid size-7 place-items-center rounded-full border-2 text-xs font-bold transition-colors ${
                    stage.status === "done"
                      ? "border-[color:var(--color-control-trust)] bg-[color:var(--color-control-trust)] text-white"
                      : stage.status === "current"
                        ? "border-[color:var(--color-primary)] bg-[color:var(--color-primary)] text-white"
                        : "border-[color:var(--color-border-subtle)] bg-white text-[color:var(--color-text-secondary)]"
                  }`}
                  aria-label={`${stage.label} — ${stage.status}`}
                >
                  {stage.status === "done" ? (
                    <CheckIcon size={13} />
                  ) : (
                    <span>{i + 1}</span>
                  )}
                </span>
                <span
                  className={`mt-1.5 max-w-[72px] text-center text-[11px] leading-[1.3] ${
                    stage.status === "done"
                      ? "font-semibold text-[color:var(--color-control-trust)]"
                      : stage.status === "current"
                        ? "font-bold text-[color:var(--color-primary)]"
                        : `font-medium ${grayText}`
                  }`}
                >
                  {stage.label}
                </span>
              </div>
              {!isLast && (
                <div
                  className={`mx-1 h-[2px] w-10 shrink-0 rounded-full sm:w-14 ${
                    stage.status === "done"
                      ? "bg-[color:var(--color-control-trust)]"
                      : "bg-[color:var(--color-border)]"
                  }`}
                  aria-hidden="true"
                />
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

// ─── Info banner ───────────────────────────────────────────────────────────────

function InfoBanner({ message }: { message: string }) {
  return (
    <div
      role="status"
      className="rounded-[var(--radius-lg)] border border-[#b6dfc9] bg-[color:var(--color-banner-bg)] px-4 py-3 text-[13px] leading-5 text-[color:var(--color-banner-text)]"
    >
      {message}
    </div>
  );
}

// ─── Stat cards (Review work tab) ─────────────────────────────────────────────

function ReviewStatCard({
  value,
  caption,
  accent,
}: {
  value: string | number;
  caption: string;
  accent?: "trust" | "warn" | "default";
}) {
  const valueColor =
    accent === "trust"
      ? "text-[color:var(--color-control-trust)]"
      : accent === "warn"
        ? "text-[color:var(--color-amber)]"
        : "text-[color:var(--color-text-primary)]";
  return (
    <div className={`${card} flex flex-col gap-1 p-5`}>
      <span className={`text-[clamp(28px,4vw,36px)] font-extrabold leading-none ${valueColor}`}>
        {value}
      </span>
      <span className={`mt-1 text-[13px] leading-5 ${grayText}`}>{caption}</span>
    </div>
  );
}

function ReviewStatCards({ stats }: { stats: ReviewStats }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <ReviewStatCard value={stats.responsesSubmitted.value} caption={stats.responsesSubmitted.caption} />
      <ReviewStatCard value={stats.approved.value} caption={stats.approved.caption} accent="trust" />
      <ReviewStatCard value={stats.waitingForYou.value} caption={stats.waitingForYou.caption} />
      <ReviewStatCard value={stats.sentBack.value} caption={stats.sentBack.caption} accent="warn" />
    </div>
  );
}

// ─── Status badge (Review work tab) ───────────────────────────────────────────

const STATUS_CONFIG: Record<SubmissionStatus, { label: string; className: string }> = {
  ready: { label: "Ready to review", className: "bg-[#e3f2ff] text-[#1d5fbf]" },
  sent_back: { label: "Sent back", className: "bg-[#fff3e0] text-[#b45309]" },
  approved: {
    label: "Approved",
    className: "bg-[color:var(--color-banner-bg)] text-[color:var(--color-banner-text)]",
  },
};

function StatusBadge({ status }: { status: SubmissionStatus }) {
  const { label, className } = STATUS_CONFIG[status];
  return <span className={`${chip} ${className}`}>{label}</span>;
}

// ─── Submission row / card (Review work tab) ───────────────────────────────────

function SubmissionRow({ row, projectId }: { row: EnumeratorSubmission; projectId: string }) {
  // TODO: connect API — update hrefs to real submission-review routes
  const reviewHref = `/researcher/projects/${projectId}/submissions/${row.id}/review`;
  const viewHref = `/researcher/projects/${projectId}/submissions/${row.id}`;
  // TODO: link route — replace "#" with real flagged-household route per row
  const flaggedHref = `#`;

  return (
    <tr className="border-t border-[color:var(--color-border)] transition-colors hover:bg-[color:var(--color-bg-subtle)]">
      <td className="px-4 py-3 sm:px-5">
        <div className="flex items-center gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[color:var(--color-control-trust)] text-[13px] font-bold text-white">
            {row.initials}
          </span>
          <div className="min-w-0">
            <p className="truncate text-[14px] font-bold text-[color:var(--color-text-primary)]">{row.name}</p>
            <p className={`truncate text-[12px] ${grayText}`}>{row.lga}</p>
          </div>
        </div>
      </td>
      <td className={`whitespace-nowrap px-4 py-3 text-[13px] sm:px-5 ${grayText}`}>{row.submittedAt}</td>
      <td className="px-4 py-3 text-[13px] font-semibold text-[color:var(--color-text-body)] sm:px-5">{row.responsesCount}</td>
      <td className="px-4 py-3 sm:px-5">
        {row.flaggedCount > 0 ? (
          // TODO: link route — replace flaggedHref with real flagged-household route
          <Link href={flaggedHref} className={`${chip} bg-[#fff3e0] text-[#b45309] hover:underline`}>
            {row.flaggedCount}/{row.responsesCount} flagged
          </Link>
        ) : (
          <span className={`text-[13px] ${grayText}`}>0</span>
        )}
      </td>
      <td className="px-4 py-3 sm:px-5"><StatusBadge status={row.status} /></td>
      <td className="px-4 py-3 text-right sm:px-5">
        {row.status === "ready" ? (
          <Link
            href={reviewHref}
            className="inline-flex h-8 items-center rounded-[var(--radius-md)] border border-[color:var(--color-primary)] px-3 text-[12px] font-bold text-[color:var(--color-primary)] hover:bg-[color:var(--color-bg-selected)]"
          >
            Review
          </Link>
        ) : (
          <Link href={viewHref} className="text-[13px] font-bold text-[color:var(--color-text-link)] hover:underline">
            View
          </Link>
        )}
      </td>
    </tr>
  );
}

function SubmissionCard({ row, projectId }: { row: EnumeratorSubmission; projectId: string }) {
  const reviewHref = `/researcher/projects/${projectId}/submissions/${row.id}/review`;
  const viewHref = `/researcher/projects/${projectId}/submissions/${row.id}`;
  return (
    <li className={`${card} p-4`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[color:var(--color-control-trust)] text-[13px] font-bold text-white">
            {row.initials}
          </span>
          <div>
            <p className="text-[14px] font-bold text-[color:var(--color-text-primary)]">{row.name}</p>
            <p className={`text-[12px] ${grayText}`}>{row.lga}</p>
          </div>
        </div>
        <StatusBadge status={row.status} />
      </div>
      <dl className="mt-3 grid grid-cols-3 gap-3 border-t border-[color:var(--color-border)] pt-3 text-center">
        <div>
          <dt className={`text-[11px] leading-4 ${grayText}`}>Submitted</dt>
          <dd className="mt-0.5 text-[13px] font-semibold text-[color:var(--color-text-body)]">{row.submittedAt}</dd>
        </div>
        <div>
          <dt className={`text-[11px] leading-4 ${grayText}`}>Responses</dt>
          <dd className="mt-0.5 text-[13px] font-semibold text-[color:var(--color-text-body)]">{row.responsesCount}</dd>
        </div>
        <div>
          <dt className={`text-[11px] leading-4 ${grayText}`}>Flagged</dt>
          <dd className="mt-0.5 text-[13px] font-semibold text-[color:var(--color-text-body)]">{row.flaggedCount}</dd>
        </div>
      </dl>
      <div className="mt-3 flex justify-end">
        {row.status === "ready" ? (
          <Link href={reviewHref} className="inline-flex h-8 items-center rounded-[var(--radius-md)] border border-[color:var(--color-primary)] px-3 text-[12px] font-bold text-[color:var(--color-primary)]">
            Review
          </Link>
        ) : (
          <Link href={viewHref} className="text-[13px] font-bold text-[color:var(--color-text-link)] hover:underline">View</Link>
        )}
      </div>
    </li>
  );
}

function WorkSubmittedCard({
  submissions,
  payPerEnumerator,
  projectId,
}: {
  submissions: EnumeratorSubmission[];
  payPerEnumerator: string;
  projectId: string;
}) {
  return (
    <section className={`${card} overflow-hidden`}>
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-6">
        <h2 className="text-[17px] font-extrabold text-[color:var(--color-text-primary)]">Work submitted</h2>
        <span className={`text-[13px] font-semibold ${grayText}`}>{payPerEnumerator} per enumerator</span>
      </div>
      <div className="hidden overflow-x-auto sm:block">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <thead>
            <tr className="border-y border-[color:var(--color-border)] bg-[color:var(--color-bg-subtle)]">
              {["Enumerator", "Submitted", "Responses", "Flagged", "Status", ""].map((col) => (
                <th key={col} scope="col" className={`px-4 py-2.5 text-[12px] font-bold text-[color:var(--color-text-secondary)] sm:px-5 ${col === "" ? "text-right" : ""}`}>
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {submissions.map((row) => (
              <SubmissionRow key={row.id} row={row} projectId={projectId} />
            ))}
          </tbody>
        </table>
      </div>
      <ul className="flex flex-col gap-3 p-4 sm:hidden">
        {submissions.map((row) => (
          <SubmissionCard key={row.id} row={row} projectId={projectId} />
        ))}
      </ul>
    </section>
  );
}

// ─── Project status badge ──────────────────────────────────────────────────────

function ProjectStatusBadge({ status }: { status: ProjectHeader["status"] }) {
  return (
    <span
      className={`${chip} ${
        status === "Review"
          ? "bg-[#e3f2ff] text-[#1d5fbf]"
          : status === "Active"
            ? "bg-[color:var(--color-banner-bg)] text-[color:var(--color-banner-text)]"
            : "bg-[color:var(--color-bg-subtle)] text-[color:var(--color-text-secondary)]"
      }`}
    >
      {status}
    </span>
  );
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

// ─── Helper: build EnumeratorDrawerData from a progress row ───────────────────

function drawerDataFromRow(row: EnumeratorProgressRow, projectId: string): EnumeratorDrawerData {
  // TODO: connect API — replace this stub with real per-enumerator detail data
  return {
    id: row.id,
    name: row.name,
    initials: row.initials,
    meta: `${row.lga} · Hausa, English`,
    rating: 4.3,
    isVerified: true,
    progress: row.done,
    progressPct: row.donePct,
    progressAccent: row.barAccent,
    progressLabel: row.status === "behind" ? "Behind" : "On track",
    progressNote: row.status === "behind"
      ? "She needs about 9 a day to finish by Friday."
      : "On track to finish on time.",
    days: [
      { label: "Mon 24 Nov", areas: "Gama", count: 6 },
      { label: "Tue 25 Nov", areas: "Gama, Kawo", count: 5 },
      { label: "Wed 26 Nov", areas: "Kawo", count: 4, isToday: true },
    ],
    lastSync: "12:15 pm today",
    avgTimePerHousehold: "21 min",
    flaggedResponses: "1 (Households 9 and 12)",
    lateNote:
      "A late sync can mean she's working without network. Her responses will arrive when her phone connects.",
    messageHref: `#`, // TODO: link route — replace with real messages href
  };
}

// ─── Root component ────────────────────────────────────────────────────────────

export function FieldworkMonitoring({
  project,
  stepper,
  bannerMessage,
  stats,
  payPerEnumerator,
  submissions,
  progressData,
  teamData,
}: FieldworkMonitoringProps) {
  const defaultTab: TabId =
    project.status === "Active" || project.status === "Recruiting"
      ? "progress"
      : "review";

  const [activeTab, setActiveTab] = useState<TabId>(defaultTab);
  const [drawerData, setDrawerData] = useState<EnumeratorDrawerData | null>(null);
  const [cancelOpen, setCancelOpen] = useState(false);

  const tabs: TabDef[] = [
    { id: "progress", label: "Progress" },
    { id: "review", label: "Review work" },
    { id: "responses", label: "Responses", count: project.responsesCount },
    { id: "team", label: "Team and field passes", count: project.teamCount },
    { id: "details", label: "Project details" },
    { id: "messages", label: "Messages" },
  ];

  // ── Title-row action buttons — different per tab ───────────────────────────
  function TitleActions() {
    if (activeTab === "progress") {
      return (
        <div className="flex shrink-0 flex-wrap gap-2">
          <button
            type="button"
            className="inline-flex h-9 items-center gap-2 rounded-[var(--radius-md)] border border-[color:var(--color-primary)] px-4 text-[13px] font-bold text-[color:var(--color-primary)] hover:bg-[color:var(--color-bg-selected)]"
          >
            <MessageIcon size={14} />
            Message team
          </button>
          <button
            type="button"
            className="inline-flex h-9 items-center gap-2 rounded-[var(--radius-md)] border border-[color:var(--color-primary)] px-4 text-[13px] font-bold text-[color:var(--color-primary)] hover:bg-[color:var(--color-bg-selected)]"
          >
            <DownloadIcon size={14} />
            Download responses
          </button>
        </div>
      );
    }
    if (activeTab === "review") {
      return (
        <button
          type="button"
          className="inline-flex shrink-0 items-center gap-2 rounded-[var(--radius-md)] border border-[color:var(--color-primary)] px-4 py-2.5 text-[13px] font-bold text-[color:var(--color-primary)] hover:bg-[color:var(--color-bg-selected)]"
        >
          <DownloadIcon size={15} />
          Download responses
        </button>
      );
    }
    if (activeTab === "team") {
      return (
        <button
          type="button"
          className="inline-flex shrink-0 items-center gap-2 rounded-[var(--radius-md)] border border-[color:var(--color-primary)] px-4 py-2.5 text-[13px] font-bold text-[color:var(--color-primary)] hover:bg-[color:var(--color-bg-selected)]"
        >
          <PlusIcon size={14} />
          Add to team
        </button>
      );
    }
    return null;
  }

  return (
    <>
      <div className="mx-auto w-full max-w-[1200px]">
        {/* Back link */}
        <Link
          href="/researcher/projects"
          className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[color:var(--color-text-link)] hover:underline"
        >
          <ArrowLeftIcon size={14} />
          All projects
        </Link>

        {/* Title row */}
        <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <h1 className="text-[clamp(22px,4vw,30px)] font-extrabold leading-tight text-[color:var(--color-primary)]">
              {project.title}
            </h1>
            <ProjectStatusBadge status={project.status} />
          </div>
          <TitleActions />
        </div>

        {/* Subtitle */}
        <p className={`mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] ${grayText}`}>
          <span>{project.location}</span>
          <span className="inline-flex items-center gap-1" aria-label={`Fieldwork end date: ${formatDate(project.fieldworkEndDate)}`}>
            <CalendarIcon size={13} />
            {project.status === "Active" || project.status === "Recruiting"
              ? `Fieldwork ends ${formatDate(project.fieldworkEndDate)}`
              : `Fieldwork ended ${formatDate(project.fieldworkEndDate)}`}
          </span>
        </p>

        {/* Tabs */}
        <div className="mt-5">
          <ProjectTabs tabs={tabs} activeId={activeTab} onSelect={setActiveTab} />
        </div>

        {/* Stepper — shown on all tabs */}
        <div className={`mt-6 ${card} px-5 py-5 sm:px-6`}>
          <ProjectStepper stages={stepper} />
        </div>

        {/* ── PROGRESS tab ── */}
        {activeTab === "progress" && progressData && (
          <ProgressTab
            data={progressData}
            projectId={project.id}
            onOpenDrawer={(row) => setDrawerData(drawerDataFromRow(row, project.id))}
          />
        )}

        {activeTab === "progress" && !progressData && (
          <div className={`mt-6 ${card} flex min-h-[200px] items-center justify-center`}>
            <p className={`text-[14px] ${grayText}`}>Progress data not available yet.</p>
          </div>
        )}

        {/* ── REVIEW WORK tab ── */}
        {activeTab === "review" && (
          <div className="mt-6 flex flex-col gap-6">
            <InfoBanner message={bannerMessage} />
            <ReviewStatCards stats={stats} />
            <WorkSubmittedCard
              submissions={submissions}
              payPerEnumerator={payPerEnumerator}
              projectId={project.id}
            />
          </div>
        )}

        {/* ── TEAM tab ── */}
        {activeTab === "team" && teamData && (
          <TeamTab data={teamData} />
        )}

        {activeTab === "team" && !teamData && (
          <div className={`mt-6 ${card} flex min-h-[200px] items-center justify-center`}>
            <p className={`text-[14px] ${grayText}`}>Team data not available yet.</p>
          </div>
        )}

        {/* ── Other tabs placeholder ── */}
        {activeTab !== "progress" &&
          activeTab !== "review" &&
          activeTab !== "team" && (
          <div className={`mt-6 ${card} flex min-h-[260px] items-center justify-center px-6 py-16 text-center`}>
            <div>
              <p className="text-[15px] font-bold text-[color:var(--color-text-primary)]">
                {tabs.find((t) => t.id === activeTab)?.label}
              </p>
              <p className={`mt-1 text-[13px] ${grayText}`}>This tab will be built next.</p>
            </div>
          </div>
        )}

        {/* Cancel project link — shown on progress tab only */}
        {activeTab === "progress" && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setCancelOpen(true)}
              className={`text-[13px] font-bold text-[#c62828] hover:underline`}
            >
              Cancel project
            </button>
          </div>
        )}
      </div>

      {/* Enumerator drawer */}
      <EnumeratorDrawer
        open={drawerData !== null}
        data={drawerData}
        onClose={() => setDrawerData(null)}
      />

      {/* Cancel modal */}
      <CancelProjectModal
        open={cancelOpen}
        projectTitle={project.title}
        responsesIn={stats.responsesSubmitted.value}
        onClose={() => setCancelOpen(false)}
        onConfirm={(_reason, _note) => {
          // TODO: connect API — call your project cancellation endpoint here
          setCancelOpen(false);
        }}
      />
    </>
  );
}
