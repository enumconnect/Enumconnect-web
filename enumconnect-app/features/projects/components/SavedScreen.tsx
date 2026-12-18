"use client";

import Link from "next/link";
import { useState } from "react";
import { EnumeratorProfile } from "@/features/projects/components/EnumeratorProfile";
import { card, grayText } from "@/features/projects/components/WizardParts";
import { ENUMERATORS, type Enumerator } from "@/features/projects/data/enumerators";
import { SAVED_PEOPLE, SAVED_TEAMS, type SavedPerson } from "@/features/projects/data/saved";

const primarySm =
  "h-8 rounded-[var(--radius-md)] bg-[color:var(--color-primary)] px-3 text-xs font-bold text-white";
const outlineSm =
  "h-8 rounded-[var(--radius-md)] border border-[color:var(--color-primary)] px-3 text-xs font-bold text-[color:var(--color-primary)]";
const linkBtn = "text-xs leading-4 font-bold text-[color:var(--color-text-link)]";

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

export function SavedScreen() {
  const [people, setPeople] = useState(SAVED_PEOPLE);
  const [invited, setInvited] = useState<Record<string, string>>({});
  const [viewing, setViewing] = useState<string | null>(null);

  const remove = (id: string) => {
    setPeople((list) => list.filter((p) => p.id !== id));
    setViewing(null);
  };
  const invite = (id: string) => setInvited((m) => ({ ...m, [id]: "Invited just now" }));
  const viewed = people.find((p) => p.id === viewing);

  return (
    <div className="mx-auto w-full max-w-[1200px] px-6 pt-8 pb-16">
      <div className="flex items-start justify-between gap-6">
        <div>
          <div role="heading" aria-level={1} className="text-[32px] leading-10 font-extrabold text-[color:var(--color-text-primary)]">
            Saved Enumerators
          </div>
          <p className={`mt-1 text-sm leading-5 ${grayText}`}>View and manage enumerators you&apos;ve saved across projects.</p>
        </div>
        <Link
          href="/researcher/projects/demo/find-enumerators"
          className="inline-flex h-10 shrink-0 items-center rounded-[var(--radius-md)] border border-[color:var(--color-primary)] px-4 text-xs font-bold text-[color:var(--color-primary)]"
        >
          Find enumerators
        </Link>
      </div>

      <div className="mt-5 flex items-center gap-2">
        <a href="#teams" className="rounded-full bg-[color:var(--color-bg-selected)] px-3 py-1.5 text-xs leading-4 font-bold text-[color:var(--color-primary)]">
          Teams {SAVED_TEAMS.length}
        </a>
        <a href="#people" className="rounded-full bg-[color:var(--color-bg-subtle)] px-3 py-1.5 text-xs leading-4 font-bold text-[color:var(--color-text-secondary)]">
          People {people.length}
        </a>
      </div>

      <section id="teams" className="mt-5 grid grid-cols-2 gap-6">
        {SAVED_TEAMS.map((t) => (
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
            <div className="mt-4 flex items-center gap-3">
              <button type="button" className={primarySm}>
                Invite team to a project
              </button>
              <button type="button" className={outlineSm}>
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
          <ul className="mt-3 grid grid-cols-3 gap-4">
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
                    <span className="rounded-md bg-[#e3f2ff] px-2 py-1 text-[11px] leading-4 font-semibold text-[#1d5fbf]">Invited · waiting</span>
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
    </div>
  );
}