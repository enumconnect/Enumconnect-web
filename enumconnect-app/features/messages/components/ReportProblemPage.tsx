"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeftIcon, CheckIcon, XIcon } from "@/components/ui/Icons";
import { grayText } from "@/features/projects/components/WizardParts";
import { routes } from "@/features/dashboard/lib/routes";

// ─── Report sent modal ─────────────────────────────────────────────────────────

function ReportSentModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      aria-labelledby="report-sent-title"
      className="m-auto w-[min(calc(100%-32px),400px)] rounded-[20px] bg-white p-0 shadow-[0_20px_60px_rgba(0,0,0,0.18)] backdrop:bg-[#c0bdd4]/60"
    >
      <div className="relative p-6 sm:p-8 text-center">
        {/* Green check circle */}
        <span className="inline-grid size-12 place-items-center rounded-full bg-[color:var(--color-banner-bg)] text-[color:var(--color-control-trust)]">
          <CheckIcon size={22} />
        </span>

        <h2
          id="report-sent-title"
          className="mt-4 text-[20px] font-extrabold text-[color:var(--color-text-primary)]"
        >
          Report sent
        </h2>

        <p className="mt-3 text-[14px] leading-6 text-[color:var(--color-text-body)]">
          Thanks for letting us know. Our team will review your report within 1
          working day and may contact you for more details. The person you
          reported won&apos;t know it came from you.
        </p>

        <Link
          href={routes.dashboard}
          className="mt-6 flex h-11 items-center justify-center rounded-[10px] bg-[color:var(--color-primary)] text-[14px] font-bold text-white hover:bg-[#17179b]"
        >
          Back to dashboard
        </Link>
      </div>
    </dialog>
  );
}

// ─── Report options ────────────────────────────────────────────────────────────

const OPTIONS = [
  { id: "outside_payment", label: "An enumerator asked me to pay them outside EnumConnect" },
  { id: "badly",           label: "An enumerator behaved badly at a site" },
  { id: "money",           label: "Someone asked me for money" },
  { id: "quality",         label: "Poor work quality" },
  { id: "deadline",        label: "Missed deadline" },
  { id: "cancellation",    label: "Cancellation" },
  { id: "other",           label: "Something else" },
];

// ─── Root ReportProblemPage ────────────────────────────────────────────────────

export function ReportProblemPage() {
  const [selected, setSelected] = useState("outside_payment");
  const [description, setDescription] = useState(
    "Musa B. messaged me on WhatsApp and asked me to pay him directly for the next survey, in cash.",
  );
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <div className="mx-auto w-full max-w-[1200px]">
        {/* Back link */}
        <Link
          href={routes.help}
          className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[color:var(--color-text-link)] hover:underline"
        >
          <ArrowLeftIcon size={14} />
          Back to help
        </Link>

        {/* Title */}
        <h1 className="mt-5 text-[clamp(22px,4vw,30px)] font-extrabold text-[color:var(--color-text-primary)]">
          Report a problem
        </h1>
        <p className={`mt-1 text-[14px] ${grayText}`}>
          Your report is private. The person you report won&apos;t know it came
          from you.
        </p>

        {/* Two-column layout */}
        <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.9fr)_minmax(240px,1fr)]">
          {/* Main card */}
          <section className="overflow-hidden rounded-[var(--radius-lg)] border border-[color:var(--color-border)] bg-[color:var(--color-bg-surface)] p-6">
            <p className="text-[14px] leading-6 text-[color:var(--color-text-body)]">
              Tell us what happened. If someone is in immediate danger, call 112
              first.
            </p>

            {/* Radio options */}
            <fieldset className="mt-4 border-0 p-0">
              <legend className="text-[14px] font-bold text-[color:var(--color-text-primary)]">
                What happened?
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
                        name="report-reason"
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

            {/* Description textarea */}
            <label className="mt-5 block">
              <span className="text-[14px] font-bold text-[color:var(--color-text-primary)]">
                Describe what happened
              </span>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                className="mt-2 w-full resize-y rounded-[10px] border border-[color:var(--color-border-focus)] bg-white p-3 text-[14px] leading-5 text-[color:var(--color-text-primary)] outline-none focus:ring-1 focus:ring-[color:var(--color-border-focus)]"
              />
            </label>

            {/* Attach */}
            <button
              type="button"
              className="mt-2 text-[13px] font-bold text-[color:var(--color-primary)] hover:underline"
            >
              + Add a photo or screenshot (optional)
            </button>

            {/* Send report → opens modal */}
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="mt-5 flex h-12 w-full items-center justify-center rounded-[10px] bg-[color:var(--color-primary)] text-[14px] font-bold text-white hover:bg-[#17179b]"
            >
              Send report
            </button>
          </section>

          {/* Right green note */}
          <aside className="rounded-[var(--radius-lg)] bg-[color:var(--color-banner-bg)] px-4 py-4 text-[13px] leading-5 text-[color:var(--color-banner-text)]">
            Reporting won&apos;t affect your project or payments. We may ask for
            a screenshot. We&apos;ll reply within 1 working day.
          </aside>
        </div>
      </div>

      {/* Report sent modal (Screen 10) */}
      <ReportSentModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}
