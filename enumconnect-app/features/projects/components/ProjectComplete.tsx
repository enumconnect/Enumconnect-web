"use client";

import { useState } from "react";
import { CircleCheckIcon, ChevronDownIcon, DownloadIcon } from "@/components/ui/Icons";
import { card, grayText } from "@/features/projects/components/WizardParts";
import type {
  CompletedStepperStage,
  DatasetDownload,
  ProjectCompleteData,
  ProjectFinanceSummary,
} from "@/features/projects/types/fieldworkMonitoring";

// ─── Helpers ───────────────────────────────────────────────────────────────────

const chip = "rounded-md px-2 py-0.5 text-[11px] leading-4 font-semibold";

function fmt(n: number) {
  return `₦${n.toLocaleString("en-NG")}`;
}

// ─── Stat card ─────────────────────────────────────────────────────────────────

function StatCard({
  label,
  value,
  caption,
}: {
  label: string;
  value: string | number;
  caption: string;
}) {
  return (
    <div className={`${card} p-5`}>
      <p className={`text-[13px] leading-4 ${grayText}`}>{label}</p>
      <p className="mt-1 text-[clamp(28px,4vw,36px)] font-extrabold leading-none text-[color:var(--color-text-primary)]">
        {value}
      </p>
      <p className={`mt-1.5 text-[12px] leading-4 ${grayText}`}>{caption}</p>
    </div>
  );
}

// ─── Completed stepper ────────────────────────────────────────────────────────

function CompletedStepper({
  stages,
}: {
  stages: CompletedStepperStage[];
}) {
  return (
    <div className="overflow-x-auto">
      <ol
        aria-label="Project timeline"
        className="flex min-w-max items-start gap-0"
      >
        {stages.map((stage, i) => {
          const isLast = i === stages.length - 1;
          return (
            <li key={stage.label} className="flex items-start">
              <div className="flex flex-col items-center">
                <span className="text-[color:var(--color-control-trust)]">
                  <CircleCheckIcon size={28} />
                </span>
                <span className="mt-2 max-w-[72px] text-center text-[12px] font-bold leading-[1.3] text-[color:var(--color-text-primary)]">
                  {stage.label}
                </span>
                <span className={`mt-1 text-center text-[11px] leading-[1.3] ${grayText}`}>
                  {stage.date}
                </span>
              </div>
              {!isLast && (
                <div
                  className="mx-1 mt-3 h-[2px] w-8 shrink-0 rounded-full bg-[color:var(--color-control-trust)] sm:w-12"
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

// ─── Dataset download row ─────────────────────────────────────────────────────

function DownloadRow({ dl }: { dl: DatasetDownload }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[color:var(--color-border)] py-4">
      <div>
        <p className="text-[14px] font-bold text-[color:var(--color-text-primary)]">
          {dl.label}
        </p>
        <p className={`mt-0.5 text-[12px] leading-4 ${grayText}`}>
          {dl.description} · {dl.sizeLabel}
        </p>
      </div>
      <button
        type="button"
        className="inline-flex h-9 items-center gap-1.5 rounded-[var(--radius-md)] border border-[color:var(--color-primary)] px-4 text-[13px] font-bold text-[color:var(--color-primary)] hover:bg-[color:var(--color-bg-selected)]"
      >
        <DownloadIcon size={14} />
        Download
      </button>
    </div>
  );
}

// ─── Finance summary (right panel) ───────────────────────────────────────────

function FinanceSummary({
  summary,
  projectOptions,
}: {
  summary: ProjectFinanceSummary;
  projectOptions: string[];
}) {
  const [selected, setSelected] = useState(summary.projectTitle);

  const lines = [
    { label: "Funded",              value: fmt(summary.funded) },
    { label: "Paid to enumerators", value: fmt(summary.paidToEnumerators) },
    { label: "Refunded",            value: fmt(0) },
    { label: "Service fee",         value: fmt(summary.serviceFee) },
  ];

  return (
    <div className={`${card} p-5`}>
      <p className="text-[16px] font-extrabold text-[color:var(--color-text-primary)]">
        {selected}
      </p>

      {/* Change project select */}
      <div className="relative mt-3">
        <select
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
          className="h-10 w-full appearance-none rounded-[var(--radius-md)] border border-[color:var(--color-border-default)] bg-white pl-3 pr-9 text-[13px] text-[color:var(--color-text-primary)] outline-none focus:border-[color:var(--color-primary)]"
        >
          {projectOptions.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
        <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-[color:var(--color-text-secondary)]">
          <ChevronDownIcon size={15} />
        </span>
      </div>

      {/* Line items */}
      <dl className="mt-4 flex flex-col gap-2.5">
        {lines.map(({ label, value }) => (
          <div key={label} className="flex items-center justify-between gap-4">
            <dt className={`text-[13px] ${grayText}`}>{label}</dt>
            <dd className="text-[13px] font-semibold text-[color:var(--color-text-primary)]">
              {value}
            </dd>
          </div>
        ))}
        <div className="my-1 border-t border-[color:var(--color-border)]" />
        <div className="flex items-center justify-between gap-4">
          <dt className={`text-[13px] ${grayText}`}>{summary.remainderLabel}</dt>
          <dd className="text-[14px] font-extrabold text-[color:var(--color-text-primary)]">
            {fmt(summary.remainder)}
          </dd>
        </div>
      </dl>

      {/* Actions */}
      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="button"
          className="inline-flex h-9 items-center rounded-[var(--radius-md)] border border-[color:var(--color-primary)] px-4 text-[13px] font-bold text-[color:var(--color-primary)] hover:bg-[color:var(--color-bg-selected)]"
        >
          View receipt
        </button>
        <a
          href="/researcher/help/report"
          className="text-[13px] font-bold text-[color:var(--color-primary)] hover:underline"
        >
          Report a problem
        </a>
      </div>
    </div>
  );
}

// ─── Run this again card ──────────────────────────────────────────────────────

function RunAgainCard({ teamSize }: { teamSize: number }) {
  return (
    <div className={`${card} p-5`}>
      <p className="text-[16px] font-extrabold text-[color:var(--color-text-primary)]">
        Run this again
      </p>
      <p className={`mt-2 text-[13px] leading-5 ${grayText}`}>
        Start a new round with the same questions and areas. You can invite the
        same {teamSize} enumerators first.
      </p>
      <div className="mt-4 flex flex-col gap-3">
        <button
          type="button"
          className="flex h-11 w-full items-center justify-center rounded-[10px] bg-[color:var(--color-primary)] text-[14px] font-bold text-white hover:bg-[#17179b]"
        >
          Repeat project
        </button>
        <button
          type="button"
          className="flex h-11 w-full items-center justify-center rounded-[10px] border border-[color:var(--color-primary)] text-[14px] font-bold text-[color:var(--color-primary)] hover:bg-[color:var(--color-bg-selected)]"
        >
          Save this team
        </button>
      </div>
    </div>
  );
}

// ─── Root ProjectComplete ─────────────────────────────────────────────────────

export function ProjectComplete({ data }: { data: ProjectCompleteData }) {
  return (
    <div className="mx-auto w-full max-w-[1200px]">
      {/* Title row */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[clamp(22px,4vw,30px)] font-extrabold leading-tight text-[color:var(--color-text-primary)]">
            {data.projectTitle} is complete
          </h1>
          <p className={`mt-1 text-[14px] ${grayText}`}>
            Closed on {data.closedDate}. All work is reviewed and every
            enumerator has been paid.
          </p>
        </div>
        <button
          type="button"
          className="inline-flex shrink-0 items-center gap-2 rounded-[var(--radius-md)] border border-[color:var(--color-primary)] px-4 py-2.5 text-[13px] font-bold text-[color:var(--color-primary)] hover:bg-[color:var(--color-bg-selected)]"
        >
          <DownloadIcon size={14} />
          Download final dataset
        </button>
      </div>

      {/* Stat cards */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Approved responses"
          value={data.stats.approvedResponses.value}
          caption={data.stats.approvedResponses.caption}
        />
        <StatCard
          label="Enumerators paid"
          value={data.stats.enumeratorsPaid.value}
          caption={data.stats.enumeratorsPaid.caption}
        />
        <StatCard
          label="Rejected responses"
          value={data.stats.rejectedResponses.value}
          caption={data.stats.rejectedResponses.caption}
        />
        <StatCard
          label="Total spent"
          value={data.stats.totalSpent.value}
          caption={data.stats.totalSpent.caption}
        />
      </div>

      {/* Two-column layout */}
      <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.9fr)_minmax(260px,1fr)]">
        {/* Left column */}
        <div className="flex flex-col gap-6">
          {/* Project status card */}
          <section className={`${card} p-5 sm:p-6`}>
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-[17px] font-extrabold text-[color:var(--color-text-primary)]">
                Project status
              </h2>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[color:var(--color-banner-bg)] px-3 py-1 text-[12px] font-bold text-[color:var(--color-banner-text)]">
                <span className="size-2 rounded-full bg-[color:var(--color-control-trust)]" />
                Closed
              </span>
            </div>
            <div className="mt-5">
              <CompletedStepper stages={data.completedStepper} />
            </div>
          </section>

          {/* Final dataset card */}
          <section className={`${card} p-5 sm:p-6`}>
            <h2 className="text-[17px] font-extrabold text-[color:var(--color-text-primary)]">
              Your final dataset
            </h2>
            <p className={`mt-2 text-[14px] leading-6 ${grayText}`}>
              {data.datasetDescription}
            </p>
            <div className="mt-2">
              {data.downloads.map((dl) => (
                <DownloadRow key={dl.label} dl={dl} />
              ))}
            </div>
            <p className={`mt-4 border-t border-[color:var(--color-border)] pt-4 text-[12px] leading-5 ${grayText}`}>
              Downloads stay available on this page for 12 months.
            </p>
          </section>
        </div>

        {/* Right column */}
        <div className="flex flex-col gap-4">
          <FinanceSummary
            summary={data.financeSummary}
            projectOptions={data.projectOptions}
          />
          <RunAgainCard teamSize={data.teamSize} />

          {/* Closed note */}
          <div className="rounded-[var(--radius-lg)] bg-[#e3f2ff] px-4 py-3 text-[13px] leading-5 text-[#1d5fbf]">
            This project is closed. Enumerators can no longer submit, and their
            ratings are final.
          </div>
        </div>
      </div>
    </div>
  );
}
