"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeftIcon, CheckIcon } from "@/components/ui/Icons";
import { card, grayText } from "@/features/projects/components/WizardParts";
import type { AnswerRow, CheckItem, FlagReason, FlaggedHouseholdData } from "@/features/projects/types/fieldworkMonitoring";

// ─── Shared chip ───────────────────────────────────────────────────────────────

const chip = "rounded-md px-2 py-0.5 text-[11px] leading-4 font-semibold";

// ─── Flag reason card ──────────────────────────────────────────────────────────

function FlagReasonCard({ reason, index }: { reason: FlagReason; index: number }) {
  return (
    <div className="flex gap-3 rounded-[10px] border border-[#f5d78e] bg-[#fffbf0] px-4 py-3">
      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#f5d78e] text-[12px] font-bold text-[#7a4f00]">
        {index + 1}
      </span>
      <div>
        <p className="text-[13px] font-bold text-[color:var(--color-text-primary)]">
          {reason.label}
        </p>
        <p className={`mt-0.5 text-[12px] leading-5 ${grayText}`}>{reason.detail}</p>
      </div>
    </div>
  );
}

// ─── Checks list ───────────────────────────────────────────────────────────────

function ChecksList({ checks }: { checks: CheckItem[] }) {
  return (
    <ul className="mt-3 flex flex-col gap-2">
      {checks
        .filter((c) => c.passed)
        .map((c, i) => (
          <li key={i} className="flex items-center gap-2 text-[13px] text-[color:var(--color-text-body)]">
            <span className="grid size-5 shrink-0 place-items-center rounded-full bg-[color:var(--color-control-trust)] text-white">
              <CheckIcon size={11} />
            </span>
            {c.label}
          </li>
        ))}
    </ul>
  );
}

// ─── Answers section ───────────────────────────────────────────────────────────

function AnswersSection({
  answers,
  total,
}: {
  answers: AnswerRow[];
  total: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? answers : answers.slice(0, 5);

  return (
    <section className={`${card} overflow-hidden`}>
      <div className="flex items-center justify-between gap-3 px-5 py-4 sm:px-6">
        <h2 className="text-[16px] font-extrabold text-[color:var(--color-text-primary)]">
          Answers
        </h2>
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="text-[13px] font-bold text-[color:var(--color-text-link)] hover:underline"
        >
          {expanded ? "Show fewer" : `Show all ${total}`}
        </button>
      </div>
      <ul className="divide-y divide-[color:var(--color-border)] border-t border-[color:var(--color-border)]">
        {visible.map((row) => (
          <li
            key={row.questionNumber}
            className="flex items-start justify-between gap-4 px-5 py-3 sm:px-6"
          >
            <p className={`text-[13px] leading-5 ${grayText}`}>
              {row.questionNumber}. {row.question}
            </p>
            <p className="shrink-0 text-right text-[13px] font-semibold text-[color:var(--color-text-body)]">
              {row.answer}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

// ─── Action panel ──────────────────────────────────────────────────────────────

type ActionChoice = "looks_fine" | "ask_enumerator" | "ask_team";

function ActionPanel({ enumeratorName }: { enumeratorName: string }) {
  const [choice, setChoice] = useState<ActionChoice>("ask_enumerator");
  const [note, setNote] = useState(
    `Hi ${enumeratorName.split(" ")[0]}, this one was much quicker than the others. Can you tell me what happened at this visit?`,
  );
  const [sent, setSent] = useState(false);

  const options: { id: ActionChoice; label: string }[] = [
    { id: "looks_fine", label: "It looks fine. Keep it." },
    { id: "ask_enumerator", label: `Ask ${enumeratorName.split(" ")[0]} to check it` },
    { id: "ask_team", label: "Ask the EnumConnect team to look" },
  ];

  function handleSend() {
    // TODO: connect API — submit the action choice + note to your flagged-response endpoint
    setSent(true);
  }

  return (
    <section className={`${card} p-5`}>
      <h2 className="text-[16px] font-extrabold text-[color:var(--color-text-primary)]">
        What would you like to do?
      </h2>

      <fieldset className="mt-4 flex flex-col gap-2 border-0 p-0">
        <legend className="sr-only">Choose an action</legend>
        {options.map((opt) => {
          const on = choice === opt.id;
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
                name="flag-action"
                value={opt.id}
                checked={on}
                onChange={() => setChoice(opt.id)}
                className="size-4 accent-[color:var(--color-primary)]"
              />
              {opt.label}
            </label>
          );
        })}
      </fieldset>

      {choice === "ask_enumerator" && (
        <div className="mt-4">
          <label className="block text-[13px] font-bold text-[color:var(--color-text-primary)]">
            Note to {enumeratorName.split(" ")[0]}
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={4}
              className="mt-2 w-full resize-y rounded-[10px] border border-[color:var(--color-border-default)] bg-white p-3 text-[13px] leading-5 text-[color:var(--color-text-primary)] outline-none focus:border-[color:var(--color-primary)] focus:ring-1 focus:ring-[color:var(--color-primary)]"
            />
          </label>
        </div>
      )}

      {sent ? (
        <p className="mt-4 rounded-[10px] bg-[color:var(--color-banner-bg)] px-4 py-3 text-[13px] font-semibold text-[color:var(--color-banner-text)]">
          Sent.
        </p>
      ) : (
        <button
          type="button"
          onClick={handleSend}
          className="mt-4 flex h-11 w-full items-center justify-center rounded-[10px] bg-[color:var(--color-primary)] text-[14px] font-bold text-white hover:bg-[#17179b]"
        >
          Send
        </button>
      )}

      <p className={`mt-3 text-[12px] leading-5 ${grayText}`}>
        A flag is an automatic check, not proof of a problem. It doesn't affect{" "}
        {enumeratorName.split(" ")[0]}'s rating. You approve or reject work
        later, at the review step.
      </p>
    </section>
  );
}

// ─── Root FlaggedHousehold ─────────────────────────────────────────────────────

export function FlaggedHousehold({ data }: { data: FlaggedHouseholdData }) {
  return (
    <div className="mx-auto w-full max-w-[1200px]">
      {/* Back link */}
      <Link
        href={data.backHref}
        className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[color:var(--color-text-link)] hover:underline"
      >
        <ArrowLeftIcon size={14} />
        {data.backLabel}
      </Link>

      {/* Title */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <h1 className="text-[clamp(22px,4vw,28px)] font-extrabold text-[color:var(--color-text-primary)]">
          Household {data.householdNumber}
        </h1>
        <span className={`${chip} bg-[#fff3e0] text-[#b45309]`}>
          {data.badgeLabel}
        </span>
      </div>
      <p className={`mt-1 text-[13px] leading-5 ${grayText}`}>{data.meta}</p>

      {/* Two-column layout */}
      <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(280px,1fr)]">
        {/* Left: why flagged + answers */}
        <div className="flex flex-col gap-5">
          <section className={`${card} p-5`}>
            <h2 className="text-[16px] font-extrabold text-[color:var(--color-text-primary)]">
              Why it was flagged
            </h2>
            <div className="mt-3 flex flex-col gap-2">
              {data.flagReasons.map((r, i) => (
                <FlagReasonCard key={i} reason={r} index={i} />
              ))}
            </div>

            <p className={`mt-4 text-[13px] font-semibold ${grayText}`}>
              Other checks passed
            </p>
            <ChecksList checks={data.checks} />
          </section>

          <AnswersSection answers={data.answers} total={data.totalAnswers} />
        </div>

        {/* Right: action panel */}
        <ActionPanel enumeratorName={data.enumeratorName} />
      </div>
    </div>
  );
}
