"use client";

import Link from "next/link";
import { ArrowLeftIcon, CheckIcon } from "@/components/ui/Icons";
import { grayText } from "@/features/projects/components/WizardParts";

type StepStatus = "done" | "active" | "upcoming";

type DisputeStep = {
  label: string;
  date: string;
  status: StepStatus;
};

type Props = {
  householdLabel: string;
  projectTitle: string;
  enumeratorName: string;
  caseNumber: string;
  backHref: string;
  steps: DisputeStep[];
  yourSide: string;
  enumeratorSide: string;
  reviewItems: string[];
};

export function DisputePage({
  householdLabel,
  projectTitle,
  enumeratorName,
  caseNumber,
  backHref,
  steps,
  yourSide,
  enumeratorSide,
  reviewItems,
}: Props) {
  return (
    <div className="mx-auto w-full max-w-[1200px]">
      {/* Back link */}
      <Link
        href={backHref}
        className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[color:var(--color-text-link)] hover:underline"
      >
        <ArrowLeftIcon size={14} />
        Back to messages
      </Link>

      {/* Title */}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <h1 className="text-[clamp(22px,4vw,30px)] font-extrabold text-[color:var(--color-text-primary)]">
          Dispute: {householdLabel}
        </h1>
        <span className="rounded-md bg-[#f1f1ff] px-2 py-0.5 text-[12px] font-bold text-[color:var(--color-primary)]">
          Under review
        </span>
      </div>
      <p className={`mt-1 text-[14px] ${grayText}`}>
        {projectTitle} · Between you and {enumeratorName} · Case #{caseNumber}
      </p>

      {/* Stepper cards */}
      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {steps.map((step) => (
          <div
            key={step.label}
            className={`flex items-center gap-3 rounded-[var(--radius-lg)] border p-4 ${
              step.status === "done"
                ? "border-[color:var(--color-banner-bg)] bg-[color:var(--color-banner-bg)]"
                : step.status === "active"
                  ? "border-[color:var(--color-primary)] bg-[color:var(--color-primary)]"
                  : "border-[color:var(--color-border)] bg-[color:var(--color-bg-surface)]"
            }`}
          >
            {/* Icon */}
            {step.status === "done" && (
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[color:var(--color-control-trust)] text-white">
                <CheckIcon size={12} />
              </span>
            )}
            {step.status === "active" && (
              <span className="size-3 shrink-0 rounded-full bg-white" />
            )}
            {step.status === "upcoming" && (
              <span className="size-3 shrink-0 rounded-full border-2 border-[color:var(--color-border-default)] bg-white" />
            )}
            <div>
              <p
                className={`text-[14px] font-bold ${
                  step.status === "active"
                    ? "text-white"
                    : step.status === "done"
                      ? "text-[color:var(--color-banner-text)]"
                      : "text-[color:var(--color-text-primary)]"
                }`}
              >
                {step.label}
              </p>
              <p
                className={`text-[12px] ${
                  step.status === "active"
                    ? "text-white/80"
                    : grayText
                }`}
              >
                {step.date}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Two-column layout */}
      <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.9fr)_minmax(240px,1fr)]">
        {/* Left column */}
        <div className="flex flex-col gap-5">
          {/* Two quote cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <QuoteCard label="Your side" quote={yourSide} />
            <QuoteCard label={`${enumeratorName}'s side`} quote={enumeratorSide} />
          </div>

          {/* What we're reviewing */}
          <section className="overflow-hidden rounded-[var(--radius-lg)] border border-[color:var(--color-border)] bg-[color:var(--color-bg-surface)] p-5">
            <h2 className="text-[16px] font-extrabold text-[color:var(--color-text-primary)]">
              What we&apos;re reviewing
            </h2>
            <ul className="mt-3 flex flex-col gap-2.5">
              {reviewItems.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-[14px] text-[color:var(--color-text-body)]">
                  <span className="grid size-5 shrink-0 place-items-center rounded-full bg-[color:var(--color-control-trust)] text-white">
                    <CheckIcon size={11} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Right "While you wait" card */}
        <aside className="overflow-hidden rounded-[var(--radius-lg)] border border-[color:var(--color-border)] bg-[color:var(--color-bg-surface)] p-5">
          <h2 className="text-[16px] font-extrabold text-[color:var(--color-text-primary)]">
            While you wait
          </h2>
          <p className={`mt-2 text-[13px] leading-5 ${grayText}`}>
            {enumeratorName.split(" ")[0]}&apos;s other 39 responses can still be
            approved and paid. Only {householdLabel} is on hold.
          </p>
          <p className={`mt-3 text-[13px] leading-5 ${grayText}`}>
            We&apos;ll tell you both what we decided and why. Either of you can
            add more information until then.
          </p>
          <div className="mt-5 flex flex-col gap-3">
            <button
              type="button"
              // Not designed as a destination — non-navigating
              className="flex h-10 w-full items-center justify-center rounded-[var(--radius-md)] border border-[color:var(--color-primary)] text-[14px] font-bold text-[color:var(--color-primary)] hover:bg-[color:var(--color-bg-selected)]"
            >
              Add information
            </button>
            <button
              type="button"
              // Not designed as a destination — non-navigating
              className="text-center text-[13px] font-bold text-[color:var(--color-primary)] hover:underline"
            >
              Withdraw dispute
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}

function QuoteCard({ label, quote }: { label: string; quote: string }) {
  return (
    <div className="rounded-[var(--radius-lg)] border border-[color:var(--color-border)] bg-[color:var(--color-bg-surface)] p-4">
      <p className={`text-[12px] font-semibold ${grayText}`}>{label}</p>
      <p className="mt-2 text-[14px] leading-6 text-[color:var(--color-text-primary)]">
        &ldquo;{quote}&rdquo;
      </p>
    </div>
  );
}
