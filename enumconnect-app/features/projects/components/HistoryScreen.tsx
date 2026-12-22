"use client";

import Link from "next/link";
import { card, grayText } from "@/features/projects/components/WizardParts";
import { HISTORY, HISTORY_STATS } from "@/features/projects/data/repeat";

const outlineBtn =
  "inline-flex h-10 items-center rounded-[var(--radius-md)] border border-[color:var(--color-primary)] px-4 text-xs font-bold text-[color:var(--color-primary)]";
const primaryBtn =
  "inline-flex h-10 items-center rounded-[var(--radius-md)] bg-[color:var(--color-primary)] px-4 text-xs font-bold text-white";

function Stat({ label, value, note }: { label: string; value: number; note: string }) {
  return (
    <div className={`${card} p-5`}>
      <div className={`text-xs leading-4 ${grayText}`}>{label}</div>
      <div className="mt-1 text-[28px] leading-9 font-extrabold text-[color:var(--color-text-primary)]">{value}</div>
      <div className={`text-[11px] leading-4 ${grayText}`}>{note}</div>
    </div>
  );
}

export function HistoryScreen() {
  return (
    <div className="mx-auto w-full max-w-[1200px] px-6 pt-8 pb-16">
      <div className="flex items-start justify-between gap-6">
        <div>
          <div role="heading" aria-level={1} className="text-[32px] leading-10 font-extrabold text-[color:var(--color-text-link)]">
            Your projects
          </div>
          <p className={`mt-1 text-sm leading-5 ${grayText}`}>Manage and review everything you&apos;ve run.</p>
        </div>
        <Link href="/researcher/projects/new" className={primaryBtn}>
          Create a project
        </Link>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-4">
        <Stat label="Projects completed" value={HISTORY_STATS.completed} note={HISTORY_STATS.completedNote} />
        <Stat label="Responses collected" value={HISTORY_STATS.responses} note={HISTORY_STATS.responsesNote} />
        <Stat label="Trusted enumerators" value={HISTORY_STATS.trusted} note={HISTORY_STATS.trustedNote} />
      </div>

      <ul className="mt-6 flex flex-col gap-4">
        {HISTORY.map((p) => (
          <li key={p.id} className={`${card} p-5`}>
            <div className="flex items-start justify-between gap-6">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-base leading-6 font-bold text-[color:var(--color-text-primary)]">{p.title}</span>
                  <span className="rounded-md bg-[color:var(--color-bg-subtle)] px-2 py-0.5 text-[11px] leading-4 font-semibold text-[color:var(--color-text-secondary)]">
                    {p.status}
                  </span>
                </div>
                <p className={`mt-1 text-xs leading-4 ${grayText}`}>{p.meta}</p>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <button type="button" className={outlineBtn}>
                  Download data
                </button>
                <Link href={`/researcher/projects/${p.id}/repeat`} className={primaryBtn}>
                  Repeat this project
                </Link>
              </div>
            </div>

            <dl className="mt-4 grid grid-cols-5 gap-3">
              {(
                [
                  ["Responses", p.responses],
                  ["On time", p.onTime],
                  ["Disputes", p.disputes],
                  ["Total paid", p.paid],
                  ["Your average rating", p.rating],
                ] as const
              ).map(([k, v]) => (
                <div key={k} className="rounded-[var(--radius-md)] bg-[color:var(--color-bg-subtle)] px-3 py-3">
                  <dt className={`text-[11px] leading-4 ${grayText}`}>{k}</dt>
                  <dd className="text-sm leading-5 font-bold text-[color:var(--color-text-primary)]">{v}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-4 flex items-center gap-2">
              <span className={`text-[11px] leading-4 ${grayText}`}>Team</span>
              {p.team.map((m) => (
                <span
                  key={m.initials}
                  className={`grid size-6 place-items-center rounded-full text-[10px] font-bold text-white ${
                    m.trusted ? "bg-[color:var(--color-primary)]" : "bg-[color:var(--color-control-trust)]"
                  }`}
                >
                  {m.initials}
                </span>
              ))}
              <span className={`text-[11px] leading-4 ${grayText}`}>Navy = trusted team</span>
            </div>

            <p className="mt-4 rounded-[var(--radius-md)] bg-[color:var(--color-bg-selected)] px-3 py-2 text-[11px] leading-4 text-[color:var(--color-text-body)]">
              Running a follow-up round? Repeat this project to reuse your questionnaire, areas, and rules — and invite your trusted team first.
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}