"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeftIcon } from "@/components/ui/Icons";
import { grayText } from "@/features/projects/components/WizardParts";
import { routes } from "@/features/dashboard/lib/routes";

type Props = {
  projectTitle: string;
  householdLabel: string;
  enumeratorName: string;
  /** href for "Back to messages" */
  backHref: string;
  /** href to navigate to after "Send to EnumConnect" */
  disputeHref: string;
};

const OPTIONS = [
  { id: "location_time", label: "Location or time doesn't match the project" },
  { id: "incorrect",     label: "Answers are incorrect or incomplete" },
  { id: "quality",       label: "Poor work quality" },
  { id: "late",          label: "Late submission" },
  { id: "other",         label: "Something else" },
];

export function AskEnumConnectPage({
  projectTitle,
  householdLabel,
  enumeratorName,
  backHref,
  disputeHref,
}: Props) {
  const [selected, setSelected] = useState("location_time");
  const [explanation, setExplanation] = useState(
    "The visit was recorded in Hotoro South, outside the two LGAs in the project.",
  );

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
      <h1 className="mt-5 text-[clamp(22px,4vw,30px)] font-extrabold text-[color:var(--color-text-primary)]">
        Ask EnumConnect to decide
      </h1>
      <p className={`mt-1 text-[14px] ${grayText}`}>
        {projectTitle} · {householdLabel} · {enumeratorName}
      </p>

      {/* Two-column layout */}
      <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.9fr)_minmax(240px,1fr)]">
        {/* Main card */}
        <section className="overflow-hidden rounded-[var(--radius-lg)] border border-[color:var(--color-border)] bg-[color:var(--color-bg-surface)] p-6">
          <p className="text-[14px] leading-6 text-[color:var(--color-text-body)]">
            Can't agree with an enumerator about a response? Our team will
            review both sides and make a decision.
          </p>

          {/* Radio options */}
          <fieldset className="mt-5 border-0 p-0">
            <legend className="text-[14px] font-bold text-[color:var(--color-text-primary)]">
              What&apos;s the issue?
            </legend>
            <div className="mt-3 flex flex-col gap-2">
              {OPTIONS.map((opt) => {
                const on = selected === opt.id;
                return (
                  <label
                    key={opt.id}
                    className={`flex cursor-pointer items-center gap-3 rounded-[10px] border px-4 py-3 text-[14px] text-[color:var(--color-text-body)] transition-colors ${
                      on
                        ? "border-[color:var(--color-primary)] bg-[color:var(--color-bg-selected)] font-semibold text-[color:var(--color-primary)]"
                        : "border-[color:var(--color-border-subtle)] hover:border-[color:var(--color-border-default)]"
                    }`}
                  >
                    <input
                      type="radio"
                      name="dispute-reason"
                      value={opt.id}
                      checked={on}
                      onChange={() => setSelected(opt.id)}
                      className="size-4 accent-[color:var(--color-primary)]"
                    />
                    {opt.label}
                  </label>
                );
              })}
            </div>
          </fieldset>

          {/* Explanation textarea */}
          <label className="mt-5 block">
            <span className="text-[14px] font-bold text-[color:var(--color-text-primary)]">
              Explain what happened
            </span>
            <textarea
              value={explanation}
              onChange={(e) => setExplanation(e.target.value)}
              rows={4}
              className="mt-2 w-full resize-y rounded-[10px] border border-[color:var(--color-border-focus)] bg-white p-3 text-[14px] leading-5 text-[color:var(--color-text-primary)] outline-none focus:ring-1 focus:ring-[color:var(--color-border-focus)]"
            />
          </label>

          {/* Attach link */}
          <button
            type="button"
            className="mt-2 text-[13px] font-bold text-[color:var(--color-primary)] hover:underline"
          >
            + Add evidence, such as a screenshot or file (optional)
          </button>

          {/* Submit */}
          <Link
            href={disputeHref}
            className="mt-5 flex h-12 w-full items-center justify-center rounded-[10px] bg-[color:var(--color-primary)] text-[14px] font-bold text-white hover:bg-[#17179b]"
          >
            Send to EnumConnect
          </Link>
        </section>

        {/* Right green note */}
        <aside className="rounded-[var(--radius-lg)] bg-[color:var(--color-banner-bg)] px-4 py-4 text-[13px] leading-5 text-[color:var(--color-banner-text)]">
          {enumeratorName} will see your reason and can share their side. Only
          this response is paused. Other work can still be approved and paid.
        </aside>
      </div>
    </div>
  );
}
