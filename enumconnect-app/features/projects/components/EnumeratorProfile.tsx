"use client";

import { useEffect, type ReactNode } from "react";
import { PROJECT, type Enumerator } from "@/features/projects/data/enumerators";
import { Icon, grayText } from "@/features/projects/components/WizardParts";

const joinList = (items: string[]) =>
  items.length <= 1 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

function fits(e: Enumerator) {
  const common = e.languages.filter((l) => PROJECT.languages.includes(l));
  const onSite = PROJECT.sites.includes(e.lga);
  const near = e.distanceKm !== undefined && e.distanceKm <= 15;
  return [
    {
      ok: onSite || near,
      text: onSite
        ? `Works in ${e.lga} LGA, one of your sites`
        : near
          ? `Works in ${e.lga} LGA, ${e.distanceKm} km from your sites`
          : `Works in ${e.lga} LGA, outside your sites`,
    },
    { ok: common.length > 0, text: common.length > 0 ? `Speaks ${joinList(common)}` : "Speaks none of the languages you asked for" },
    { ok: !e.busy, text: e.busy ? `Busy ${PROJECT.dates}` : `Free ${PROJECT.dates}` },
    ...(e.similarDone > 0
      ? [{ ok: true, text: `Has done ${PROJECT.type.toLowerCase()}s (${e.similarDone} projects)` }]
      : e.isNew
        ? [{ ok: true, text: `Finished ${PROJECT.type.toLowerCase()} training` }]
        : []),
  ];
}

const heading = "text-xs leading-4 font-bold text-[color:var(--color-text-primary)]";
const outline =
  "h-9 rounded-[var(--radius-md)] border border-[color:var(--color-primary)] px-4 text-xs font-bold text-[color:var(--color-primary)]";
const emptyBox = "rounded-[var(--radius-md)] bg-[color:var(--color-bg-selected)] p-3 text-xs leading-4";

function Tick({ ok }: { ok: boolean }) {
  return (
    <span
      className={`grid size-4 shrink-0 place-items-center rounded-full ${
        ok ? "bg-[color:var(--color-control-trust)] text-white" : "bg-[color:var(--color-border-default)] text-white"
      }`}
    >
      <Icon size={10}>{ok ? <path d="M4.5 10.5l3.5 3.5 7.5-8" /> : <path d="M5 10h10" />}</Icon>
    </span>
  );
}

export function EnumeratorProfile({
  e,
  invited,
  saved = false,
  onInvite,
  onSave,
  onClose,
  actions,
  title = "Enumerator Profile",
  subtitle = "Review their experience and skills before inviting them to apply.",
  note,
}: {
  e: Enumerator;
  invited?: string;
  saved?: boolean;
  onInvite?: () => void;
  onSave?: () => void;
  onClose: () => void;
  actions?: ReactNode;
  title?: string;
  subtitle?: string;
  note?: string;
}) {
  useEffect(() => {
    const esc = (ev: KeyboardEvent) => {
      if (ev.key === "Escape") onClose();
    };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [onClose]);

  const total = e.stars.reduce((a, b) => a + b, 0);
  const first = e.name.split(" ")[0];
  const stats: [string, string][] = e.isNew
    ? [
        ["✓ Verified", "All checks"],
        ["New", "No ratings yet"],
        [String(e.projects), "Projects done"],
        [e.quiz !== undefined ? `${e.quiz}/10` : "—", "Training quiz"],
      ]
    : [
        ["✓ Verified", "All checks"],
        [e.rating !== null ? `★ ${e.rating}` : "No ratings", e.rating !== null ? `${e.ratingCount} ratings` : "yet"],
        [String(e.projects), "Projects done"],
        [e.onTime !== null ? `${e.onTime}%` : "—", "On time"],
      ];

  return (
    <div className="fixed inset-0 z-40 flex justify-end bg-black/30" onClick={onClose}>
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={`${e.name} profile`}
        onClick={(ev) => ev.stopPropagation()}
        className="h-full w-full max-w-[440px] overflow-y-auto bg-[color:var(--color-bg-page)] p-4 sm:p-6"
      >
        <div role="heading" aria-level={2} className="text-lg leading-7 font-extrabold text-[color:var(--color-text-link)]">
          {title}
        </div>
        <p className={`text-xs leading-4 ${grayText}`}>{subtitle}</p>

        <div className="mt-5 flex items-start gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[color:var(--color-control-trust)] text-sm font-bold text-white">
            {e.initials}
          </span>
          <div className="min-w-0 flex-1">
            <div role="heading" aria-level={3} className="text-base leading-6 font-bold text-[color:var(--color-text-primary)]">
              {e.name}
            </div>
            <p className={`text-xs leading-4 ${grayText}`}>
              Enumerator · {e.lga}, {e.state} · {e.languages.join(", ")}
            </p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close profile" autoFocus className="px-2 text-xl leading-none text-[color:var(--color-text-secondary)]">
            ×
          </button>
        </div>

        <div className="mt-4 grid grid-cols-4 gap-2 rounded-[var(--radius-md)] border border-[color:var(--color-border)] bg-white p-3 text-center">
          {stats.map(([a, b]) => (
            <div key={b}>
              <div className="text-sm leading-5 font-bold text-[color:var(--color-text-primary)]">{a}</div>
              <div className={`text-[11px] leading-4 ${grayText}`}>{b}</div>
            </div>
          ))}
        </div>

        {note ? (
          <section className="mt-5">
            <div className={heading}>Their note</div>
            <p className={`mt-1 text-xs leading-5 ${grayText}`}>“{note}”</p>
          </section>
        ) : null}

        <section className="mt-5">
          <div className={heading}>About</div>
          <p className={`mt-1 text-xs leading-5 ${grayText}`}>{e.about}</p>
        </section>

        <section className="mt-5">
          <div className={heading}>Ratings from researchers</div>
          {total > 0 ? (
            <ul className="mt-2 flex flex-col gap-1.5">
              {e.stars.map((n, i) => (
                <li key={i} className="grid grid-cols-[80px_1fr] items-center gap-3 text-[11px] leading-4">
                  <span className={grayText}>
                    {5 - i} star{5 - i === 1 ? "" : "s"} · {n}
                  </span>
                  <span className="h-1.5 rounded-full bg-[color:var(--color-tab-track)]">
                    <span className="block h-full rounded-full bg-[color:var(--color-primary)]" style={{ width: `${(n / total) * 100}%` }} />
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <div className={`mt-2 ${emptyBox}`}>
              <p className="font-bold text-[color:var(--color-text-primary)]">No ratings yet</p>
              <p className={`mt-1 ${grayText}`}>
                Ratings show after {first}&apos;s first approved project. New enumerators pass the same ID checks and training as everyone else.
              </p>
            </div>
          )}
        </section>

        <section className="mt-5">
          <div className={heading}>Fits {PROJECT.title}</div>
          <ul className="mt-2 flex flex-col gap-1.5">
            {fits(e).map((f) => (
              <li key={f.text} className="flex items-center gap-2 text-xs leading-4 text-[color:var(--color-text-body)]">
                <Tick ok={f.ok} />
                {f.text}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-5">
          <div className={heading}>Verification</div>
          <ul className="mt-2 flex flex-col gap-1.5">
            {e.verification.map((v) => (
              <li key={v} className="flex items-start gap-2 text-xs leading-4 text-[color:var(--color-text-body)]">
                <Tick ok />
                {v}
              </li>
            ))}
          </ul>
        </section>

        {e.recent.length > 0 ? (
          <section className="mt-5">
            <div className={heading}>Recent projects on EnumConnect</div>
            <ul className="mt-2 flex flex-col gap-2">
              {e.recent.map((r) => (
                <li key={r.title} className="flex items-center justify-between rounded-[var(--radius-md)] bg-white p-3">
                  <span>
                    <span className="block text-xs leading-4 font-bold text-[color:var(--color-text-primary)]">{r.title}</span>
                    <span className={`block text-[11px] leading-4 ${grayText}`}>{r.meta}</span>
                  </span>
                  <span className="text-xs leading-4 font-bold">
                    <span className="text-[color:var(--color-amber)]">★</span> {r.rating.toFixed(1)}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ) : e.isNew ? (
          <section className="mt-5">
            <div className={heading}>Projects on EnumConnect</div>
            <div className={`mt-2 ${emptyBox}`}>
              <p className="font-bold text-[color:var(--color-text-primary)]">No projects yet</p>
              <p className={`mt-1 ${grayText}`}>{first}&apos;s completed projects and ratings will show here.</p>
            </div>
          </section>
        ) : null}

        <div className="mt-6 flex items-center gap-3">
          {actions ?? (
            <>
              <button type="button" className={outline}>
                Message
              </button>
              <button type="button" onClick={onSave} aria-pressed={saved} className={outline}>
                {saved ? "☆ Saved" : "☆ Save enumerator"}
              </button>
              {invited ? (
                <span className="h-9 content-center rounded-md bg-[#e3f2ff] px-3 text-xs leading-9 font-semibold text-[#1d5fbf]">Invited · waiting</span>
              ) : (
                <button type="button" onClick={onInvite} className="h-9 rounded-[var(--radius-md)] bg-[color:var(--color-primary)] px-4 text-xs font-bold text-white">
                  Invite to apply
                </button>
              )}
            </>
          )}
        </div>
      </aside>
    </div>
  );
}