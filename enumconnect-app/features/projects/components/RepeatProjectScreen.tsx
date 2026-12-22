"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { Toast } from "@/features/projects/components/Toast";
import { card, grayText } from "@/features/projects/components/WizardParts";
import { REPEAT_PROJECT, REPEAT_TEAM } from "@/features/projects/data/repeat";
import { formatNaira, projectCost } from "@/features/projects/lib/cost";
import { REPEAT_KEY, formatRange, type RepeatPosted } from "@/features/projects/lib/repeat";

const input =
  "h-11 w-full rounded-[var(--radius-md)] bg-[color:var(--color-bg-surface)] px-3 text-sm outline-none";

export function RepeatProjectScreen() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [start, setStart] = useState(REPEAT_PROJECT.startDate);
  const [end, setEnd] = useState(REPEAT_PROJECT.endDate);
  const [picked, setPicked] = useState<string[]>(REPEAT_TEAM.filter((p) => p.trusted).map((p) => p.id));
  const [attempted, setAttempted] = useState(false);
  const [toast, setToast] = useState(false);

  const slots = REPEAT_PROJECT.enumerators;
  const cost = projectCost(slots, REPEAT_PROJECT.pay);
  const open = Math.max(0, slots - picked.length);

  const startError = attempted && !start ? "Choose a start date." : undefined;
  const endError = attempted
    ? !end
      ? "Choose an end date."
      : start && end < start
        ? "End date can't be before the start date."
        : undefined
    : undefined;

  const toggle = (id: string) =>
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : p.length < slots ? [...p, id] : p));

  function post() {
    setAttempted(true);
    if (!start || !end || end < start) return;
    const summary: RepeatPosted = {
      title: `${REPEAT_PROJECT.title} (Round 2)`,
      dates: formatRange(start, end),
      invited: REPEAT_TEAM.filter((p) => picked.includes(p.id)).map((p) => ({ name: p.name, initials: p.initials })),
      openPlaces: open,
    };
    sessionStorage.setItem(REPEAT_KEY, JSON.stringify(summary));
    router.push(`/researcher/projects/${params.id}/repeat/posted`);
  }

  return (
    <div className="mx-auto w-full max-w-[1200px] px-6 pt-8 pb-16">
      <Link href="/researcher/projects/history" className="text-xs leading-4 font-bold text-[color:var(--color-text-link)]">
        ← Your projects
      </Link>
      <div role="heading" aria-level={1} className="mt-2 text-[32px] leading-10 font-extrabold text-[color:var(--color-text-primary)]">
        Repeat: {REPEAT_PROJECT.title}
      </div>
      <p className={`mt-1 text-sm leading-5 ${grayText}`}>We&apos;ve copied your project setup. Check the dates and team before posting.</p>

      <div className="mt-6 grid grid-cols-[1fr_320px] items-start gap-6">
        <div className="flex flex-col gap-4">
          <section className={`${card} p-5`}>
            <div className="flex items-center justify-between">
              <div role="heading" aria-level={2} className="text-sm leading-5 font-bold text-[color:var(--color-text-primary)]">
                Copied setup
              </div>
              <button type="button" className="text-xs leading-4 font-bold text-[color:var(--color-text-link)]">
                Edit
              </button>
            </div>
            <ul className="mt-3 flex flex-col gap-2">
              {REPEAT_PROJECT.setup.map((line) => (
                <li key={line} className="flex items-center gap-2 text-xs leading-4 text-[color:var(--color-text-body)]">
                  <span className="grid size-4 shrink-0 place-items-center rounded-full bg-[color:var(--color-banner-bg)] text-[10px] text-[color:var(--color-control-trust)]">
                    ✓
                  </span>
                  {line}
                </li>
              ))}
            </ul>
          </section>

          <section className={`${card} p-5`}>
            <div role="heading" aria-level={2} className="text-sm leading-5 font-bold text-[color:var(--color-text-primary)]">
              New dates
            </div>
            <div className="mt-3 grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label htmlFor="repeat-start" className="text-xs leading-4 font-bold text-[color:var(--color-text-primary)]">
                  Fieldwork starts
                </label>
                <input
                  id="repeat-start"
                  type="date"
                  value={start}
                  onChange={(e) => setStart(e.target.value)}
                  aria-invalid={startError ? true : undefined}
                  className={`${input} ${startError ? "border-2 border-[color:var(--color-border-error)]" : "border border-[color:var(--color-border-default)]"}`}
                />
                {startError ? <span role="alert" className="text-xs leading-4 text-[color:var(--color-border-error)]">{startError}</span> : null}
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="repeat-end" className="text-xs leading-4 font-bold text-[color:var(--color-text-primary)]">
                  Fieldwork ends
                </label>
                <input
                  id="repeat-end"
                  type="date"
                  min={start || undefined}
                  value={end}
                  onChange={(e) => setEnd(e.target.value)}
                  aria-invalid={endError ? true : undefined}
                  className={`${input} ${endError ? "border-2 border-[color:var(--color-border-error)]" : "border border-[color:var(--color-border-default)]"}`}
                />
                {endError ? <span role="alert" className="text-xs leading-4 text-[color:var(--color-border-error)]">{endError}</span> : null}
              </div>
            </div>
          </section>

          <section className={`${card} p-5`}>
            <div role="heading" aria-level={2} className="text-sm leading-5 font-bold text-[color:var(--color-text-primary)]">
              Your team
            </div>
            <p className={`text-xs leading-4 ${grayText}`}>Your trusted team is invited first. Any remaining places open to new applications.</p>
            <ul className="mt-3 flex flex-col gap-2">
              {REPEAT_TEAM.map((p) => {
                const on = picked.includes(p.id);
                return (
                  <li key={p.id}>
                    <label
                      className={`flex cursor-pointer items-center gap-3 rounded-[var(--radius-md)] border px-3 py-3 ${
                        on
                          ? "border-2 border-[color:var(--color-primary)] bg-[color:var(--color-bg-selected)]"
                          : "border-[color:var(--color-border)] bg-[color:var(--color-bg-surface)]"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={on}
                        onChange={() => toggle(p.id)}
                        aria-label={p.name}
                        className="size-4 accent-[color:var(--color-primary)]"
                      />
                      <span className="grid size-7 place-items-center rounded-full bg-[color:var(--color-banner-bg)] text-[10px] font-bold text-[color:var(--color-banner-text)]">
                        {p.initials}
                      </span>
                      <span>
                        <span className="block text-xs leading-4 font-bold text-[color:var(--color-text-primary)]">{p.name}</span>
                        <span className={`block text-[11px] leading-4 ${grayText}`}>
                          {p.trusted ? "Trusted" : "Worked with you"} · <span className="text-[color:var(--color-amber)]">★</span> {p.rating} · {p.last}
                        </span>
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
            <p className="mt-3 text-xs leading-4 font-semibold text-[color:var(--color-text-link)]">
              {picked.length} invited · {open} place{open === 1 ? "" : "s"} open to applications
            </p>
          </section>
        </div>

        <aside className={`${card} p-5`}>
          <div role="heading" aria-level={2} className="text-sm leading-5 font-bold text-[color:var(--color-text-primary)]">
            Cost
          </div>
          <div className="mt-3 flex flex-col gap-2 rounded-[var(--radius-md)] border border-[color:var(--color-border)] p-3 text-xs leading-4">
            <div className="flex justify-between">
              <span className={grayText}>
                {slots} enumerators × {formatNaira(REPEAT_PROJECT.pay)}
              </span>
              <span className="font-bold">{formatNaira(cost.fieldwork)}</span>
            </div>
            <div className="flex justify-between">
              <span className={grayText}>Service fee (10%)</span>
              <span className="font-bold">{formatNaira(cost.fee)}</span>
            </div>
            <div className="flex justify-between border-t border-[color:var(--color-border)] pt-2 font-bold">
              <span>Total to pay</span>
              <span>{formatNaira(cost.total)}</span>
            </div>
          </div>
          <p className={`mt-3 text-[11px] leading-4 ${grayText}`}>Same as last time. You pay only after your team is confirmed.</p>
          <button
            type="button"
            onClick={post}
            className="mt-4 h-12 w-full rounded-[var(--radius-md)] bg-[color:var(--color-primary)] text-sm font-bold text-white"
          >
            Post and send invitations
          </button>
          <button
            type="button"
            onClick={() => setToast(true)}
            className="mt-3 w-full text-center text-xs leading-4 font-bold text-[color:var(--color-text-link)]"
          >
            Save as draft
          </button>
        </aside>
      </div>

      {toast ? (
        <Toast message="Your project has been saved as a draft. You can continue editing it whenever you’re ready." onDone={() => setToast(false)} />
      ) : null}
    </div>
  );
}