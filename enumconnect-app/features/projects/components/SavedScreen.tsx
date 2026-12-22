"use client";

import Link from "next/link";
import { useState } from "react";
import { EnumeratorProfile } from "@/features/projects/components/EnumeratorProfile";
import { Toast } from "@/features/projects/components/Toast";
import { card, grayText } from "@/features/projects/components/WizardParts";
import { ENUMERATORS, type Enumerator } from "@/features/projects/data/enumerators";
import { SAVED_PEOPLE, SAVED_TEAMS, type SavedPerson } from "@/features/projects/data/saved";

const primarySm =
  "h-8 rounded-[var(--radius-md)] bg-[color:var(--color-primary)] px-3 text-xs font-bold text-white";
const outlineSm =
  "h-8 rounded-[var(--radius-md)] border border-[color:var(--color-primary)] px-3 text-xs font-bold text-[color:var(--color-primary)]";
const linkBtn = "text-xs leading-4 font-bold text-[color:var(--color-text-link)]";
const findHref = "/researcher/projects/demo/find-enumerators";

function profileOf(p: SavedPerson): Enumerator {
  const known = ENUMERATORS.find((e) => e.id === p.id);
  if (known) return known;
  const [lga, state] = p.place.split(", ");
  return {
    id: p.id,
    name: p.name,
    initials: p.initials,
    state: state ?? "",
    lga,
    languages: ["English"],
    fieldworkTypes: ["Household survey"],
    rating: p.rating,
    ratingCount: 4,
    projects: p.worked,
    onTime: 100,
    similarDone: 0,
    about: "You have worked with this enumerator before.",
    stars: [3, 1, 0, 0, 0],
    verification: ["Identity checked (NIN)", "Training passed"],
    recent: [],
  };
}

export function SavedScreen({ empty = false }: { empty?: boolean }) {
  const teams = empty ? [] : SAVED_TEAMS;
  const [people, setPeople] = useState(empty ? [] : SAVED_PEOPLE);
  const [invited, setInvited] = useState<Record<string, string>>({});
  const [viewing, setViewing] = useState<string | null>(null);
  const [toast, setToast] = useState("");

  const remove = (id: string) => {
    setPeople((list) => list.filter((p) => p.id !== id));
    setViewing(null);
  };
  const invite = (id: string) => {
    setInvited((m) => ({ ...m, [id]: "Invited just now" }));
    setToast("Invitation sent. They will get a message to apply.");
  };
  const viewed = people.find((p) => p.id === viewing);
  const nothing = people.length === 0 && teams.length === 0;

  return (
    <div className="mx-auto w-full max-w-[1200px] px-6 pt-8 pb-16">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
        <div className="min-w-0">
          <div role="heading" aria-level={1} className="text-[clamp(26px,7vw,32px)] leading-tight font-extrabold text-[color:var(--color-text-primary)]">
            Saved Enumerators
          </div>
          <p className={`mt-1 text-sm leading-5 ${grayText}`}>View and manage enumerators you&apos;ve saved across projects.</p>
        </div>
        {nothing ? null : (
          <Link
            href={findHref}
            className="inline-flex h-10 shrink-0 items-center self-start rounded-[var(--radius-md)] border border-[color:var(--color-primary)] px-4 text-xs font-bold text-[color:var(--color-primary)]"
          >
            Find enumerators
          </Link>
        )}
      </div>

      {nothing ? (
        <div className={`${card} mt-6 flex flex-col items-center px-8 py-14 text-center`}>
          <span className="grid size-14 place-items-center rounded-full bg-[color:var(--color-bg-selected)] text-xl font-bold text-[color:var(--color-primary)]">
            0
          </span>
          <div className="mt-4 text-base leading-6 font-bold text-[color:var(--color-text-primary)]">No Saved Enumerators Yet</div>
          <p className={`mt-2 max-w-[420px] text-sm leading-5 ${grayText}`}>
            Save enumerators you&apos;re interested in to easily find and invite them later.
          </p>
          <Link href={findHref} className="mt-6 text-xs leading-4 font-bold text-[color:var(--color-text-link)]">
            Find enumerators
          </Link>
        </div>
      ) : (
        <>
          <div className="mt-5 flex items-center gap-2">
            <a href="#teams" className="rounded-full bg-[color:var(--color-bg-selected)] px-3 py-1.5 text-xs leading-4 font-bold text-[color:var(--color-primary)]">
              Teams {teams.length}
            </a>
            <a href="#people" className="rounded-full bg-[color:var(--color-bg-subtle)] px-3 py-1.5 text-xs leading-4 font-bold text-[color:var(--color-text-secondary)]">
              People {people.length}
            </a>
          </div>

          <section id="teams" className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-6">
            {teams.map((t) => (
              <div key={t.id} className={`${card} p-5`}>
                <div className="flex items-center justify-between">
                  <div className="text-base leading-6 font-bold text-[color:var(--color-text-primary)]">{t.name}</div>
                  <button type="button" className={linkBtn}>
                    Edit
                  </button>
                </div>
                <div className="mt-3 flex items-center gap-2">
                  {t.members.map((m, i) => (
                    <span
                      key={m}
                      className={`grid size-9 place-items-center rounded-full text-xs font-bold text-white ${
                        i % 2 === 0 ? "bg-[color:var(--color-control-trust)]" : "bg-[color:var(--color-primary)]"
                      }`}
                    >
                      {m}
                    </span>
                  ))}
                </div>
                <p className={`mt-3 text-xs leading-4 ${grayText}`}>{t.summary}</p>
                <p className={`mt-2 text-[11px] leading-4 ${grayText}`}>
                  Last project: {t.last} · Team rating <span className="text-[color:var(--color-amber)]">★</span> {t.rating}
                </p>
                <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                  <button type="button" className={`${primarySm} w-full sm:w-auto`}>
                    Invite team to a project
                  </button>
                  <button type="button" className={`${outlineSm} w-full sm:w-auto`}>
                    Repeat last project
                  </button>
                </div>
              </div>
            ))}
          </section>

          <section id="people" className="mt-8">
            <div role="heading" aria-level={2} className="text-base leading-6 font-bold text-[color:var(--color-text-primary)]">
              People
            </div>
            {people.length === 0 ? (
              <div className="mt-3 rounded-xl border border-dashed border-[color:var(--color-border-default)] p-8 text-center text-sm text-[color:var(--color-text-secondary)]">
                No saved enumerators yet. Tap Save on an enumerator to keep them here.
              </div>
            ) : (
              <ul className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {people.map((p) => (
                  <li key={p.id} className={`${card} p-4`}>
                    <div className="flex items-start gap-3">
                      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[color:var(--color-control-trust)] text-sm font-bold text-white">
                        {p.initials}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="text-sm leading-5 font-bold text-[color:var(--color-text-primary)]">{p.name}</div>
                        <p className={`text-[11px] leading-4 ${grayText}`}>{p.place}</p>
                      </div>
                      <button
                        type="button"
                        aria-label={`Remove ${p.name} from saved`}
                        onClick={() => remove(p.id)}
                        className="text-base leading-none text-[color:var(--color-primary)]"
                      >
                        ★
                      </button>
                    </div>
                    <p className="mt-3 text-xs leading-4 text-[color:var(--color-text-body)]">
                      <span className="text-[color:var(--color-amber)]">★</span> {p.rating} · Worked with you {p.worked} time{p.worked === 1 ? "" : "s"}
                    </p>
                    <div className="mt-3 flex items-center gap-3">
                      {invited[p.id] ? (
                        <span className="h-8 content-center rounded-[var(--radius-md)] bg-[#9a9ad6] px-3 text-xs leading-8 font-bold text-white">Invited</span>
                      ) : (
                        <button type="button" onClick={() => invite(p.id)} className={primarySm}>
                          Invite to apply
                        </button>
                      )}
                      <button type="button" onClick={() => setViewing(p.id)} className={linkBtn}>
                        View profile
                      </button>
                      <button type="button" onClick={() => remove(p.id)} className={linkBtn}>
                        Remove
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </>
      )}

      {viewed ? (
        <EnumeratorProfile
          e={profileOf(viewed)}
          invited={invited[viewed.id]}
          saved
          onInvite={() => invite(viewed.id)}
          onSave={() => remove(viewed.id)}
          onClose={() => setViewing(null)}
        />
      ) : null}

      {toast ? <Toast message={toast} onDone={() => setToast("")} /> : null}
    </div>
  );
}