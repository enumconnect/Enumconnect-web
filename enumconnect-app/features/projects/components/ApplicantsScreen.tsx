"use client";

import Link from "next/link";
import { useState } from "react";
import { ApplicantCard } from "@/features/projects/components/ApplicantCard";
import { EnumeratorProfile } from "@/features/projects/components/EnumeratorProfile";
import { Icon, card, grayText } from "@/features/projects/components/WizardParts";
import { APPLICANTS, CLOSES, PAY, SLOTS, profileFor, type Applicant } from "@/features/projects/data/applicants";
import { PROJECT } from "@/features/projects/data/enumerators";
import { formatNaira } from "@/features/projects/lib/cost";

type Tab = "applicants" | "shortlist" | "details" | "messages";
const SORTS = ["Best match", "Highest rated", "Most projects"] as const;
type Sort = (typeof SORTS)[number];

const joinList = (items: string[]) =>
  items.length <= 1 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

const pill =
  "h-8 rounded-full border border-[color:var(--color-border-default)] bg-white px-3 text-xs font-semibold text-[color:var(--color-text-link)]";
const outline =
  "h-9 rounded-[var(--radius-md)] border border-[color:var(--color-primary)] px-4 text-xs font-bold text-[color:var(--color-primary)]";
const primary =
  "h-9 rounded-[var(--radius-md)] bg-[color:var(--color-primary)] px-4 text-xs font-bold text-white disabled:opacity-50";

function HowRatings() {
  return (
    <div className="rounded-xl bg-[#e3f2ff] p-4 text-xs leading-4 text-[#1d5fbf]">
      <p className="font-bold">How ratings work</p>
      <p className="mt-1">
        After each project, researchers rate the enumerator on timeliness, communication, following instructions and quality of work. The stars are the average.
      </p>
    </div>
  );
}

export function ApplicantsScreen({ empty = false }: { empty?: boolean }) {
  const people = empty ? [] : APPLICANTS;
  const [tab, setTab] = useState<Tab>("applicants");
  const [lga, setLga] = useState("");
  const [language, setLanguage] = useState("");
  const [rating, setRating] = useState("");
  const [sort, setSort] = useState<Sort>("Best match");
  const [selected, setSelected] = useState<string[]>(empty ? [] : ["ibrahim", "aisha"]);
  const [shortlist, setShortlist] = useState<string[]>(empty ? [] : ["fatima"]);
  const [showAll, setShowAll] = useState(false);
  const [viewing, setViewing] = useState<string | null>(null);
  const [notice, setNotice] = useState("");

  const lgas = Array.from(new Set(people.map((a) => a.lga)));
  const languages = Array.from(new Set(people.flatMap((a) => a.languages)));
  const filtered = people.filter(
    (a) =>
      (!lga || a.lga === lga) &&
      (!language || a.languages.includes(language)) &&
      (!rating || (rating === "new" ? a.rating === null : a.rating !== null && a.rating >= Number(rating))),
  );
  const sorted =
    sort === "Highest rated"
      ? [...filtered].sort((x, y) => (y.rating ?? 0) - (x.rating ?? 0))
      : sort === "Most projects"
        ? [...filtered].sort((x, y) => y.projects - x.projects)
        : filtered;
  const base = tab === "shortlist" ? sorted.filter((a) => shortlist.includes(a.id)) : sorted;
  const shown = tab === "applicants" && !showAll ? base.slice(0, 6) : base;
  const hidden = base.length - shown.length;
  const team = selected.map((id) => people.find((a) => a.id === id)).filter((a): a is Applicant => !!a);
  const full = selected.length >= SLOTS;
  const remaining = SLOTS - team.length;
  const viewed = people.find((a) => a.id === viewing);

  const toggleSelect = (id: string) =>
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : s.length < SLOTS ? [...s, id] : s));
  const toggleShortlist = (id: string) =>
    setShortlist((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  const tabs: [Tab, string][] = [
    ["applicants", `Applicants (${people.length})`],
    ["shortlist", `Shortlist (${shortlist.length})`],
    ["details", "Project details"],
    ["messages", "Messages"],
  ];

  return (
    <div className="mx-auto w-full max-w-[1200px] px-6 pt-8 pb-16">
      <Link href="/researcher/projects" className="inline-flex items-center gap-1 text-xs leading-4 font-bold text-[color:var(--color-text-link)]">
        <Icon size={14}>
          <path d="M16 10H4M8 5l-4 5 4 5" />
        </Icon>
        All projects
      </Link>
      <div className="mt-2 flex items-center gap-3">
        <div role="heading" aria-level={1} className="text-[32px] leading-10 font-extrabold text-[color:var(--color-text-link)]">
          {PROJECT.title}
        </div>
        <span className="rounded-md bg-[#e3f2ff] px-2 py-0.5 text-[11px] leading-4 font-semibold text-[#1d5fbf]">Applications open</span>
      </div>
      <p className={`mt-1 text-sm leading-5 ${grayText}`}>
        {PROJECT.state} · {joinList(PROJECT.sites)} LGAs · {PROJECT.dates} · {SLOTS} enumerators × {formatNaira(PAY)} · applications close {CLOSES}
      </p>

      <div role="tablist" className="mt-4 flex gap-6 border-b border-[color:var(--color-border)]">
        {tabs.map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={`-mb-px border-b-2 pb-3 text-xs leading-4 font-bold ${
              tab === id
                ? "border-[color:var(--color-text-link)] text-[color:var(--color-text-link)]"
                : "border-transparent text-[color:var(--color-text-body)]"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-[1fr_320px] items-start gap-6">
        <div>
          {tab === "details" || tab === "messages" ? (
            <div className="rounded-xl border border-dashed border-[color:var(--color-border-default)] p-10 text-center text-sm text-[color:var(--color-text-secondary)]">
              {tab === "details" ? "Project details" : "Messages"} will be built from its own design.
            </div>
          ) : people.length === 0 ? (
            <div className={`${card} flex flex-col items-center px-8 py-14 text-center`}>
              <span className="grid size-14 place-items-center rounded-full bg-[color:var(--color-bg-selected)] text-xl font-bold text-[color:var(--color-primary)]">
                0
              </span>
              <div className="mt-4 text-base leading-6 font-bold text-[color:var(--color-text-primary)]">No applications yet</div>
              <p className={`mt-2 max-w-[420px] text-sm leading-5 ${grayText}`}>
                Your project is live. Verified enumerators in {joinList(PROJECT.sites)} can see it and apply until {CLOSES}. We&apos;ll notify you as each application comes in.
              </p>
              <button type="button" onClick={() => setTab("details")} className="mt-6 text-xs leading-4 font-bold text-[color:var(--color-text-link)]">
                View project details
              </button>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-center gap-2">
                <select aria-label="LGA" value={lga} onChange={(e) => setLga(e.target.value)} className={pill}>
                  <option value="">LGA: All</option>
                  {lgas.map((l) => (
                    <option key={l} value={l}>
                      LGA: {l}
                    </option>
                  ))}
                </select>
                <select aria-label="Language" value={language} onChange={(e) => setLanguage(e.target.value)} className={pill}>
                  <option value="">Language: All</option>
                  {languages.map((l) => (
                    <option key={l} value={l}>
                      Language: {l}
                    </option>
                  ))}
                </select>
                <select aria-label="Rating" value={rating} onChange={(e) => setRating(e.target.value)} className={pill}>
                  <option value="">Rating: Any</option>
                  <option value="4.5">Rating: 4.5 and up</option>
                  <option value="4">Rating: 4 and up</option>
                  <option value="new">Rating: New</option>
                </select>
                <select aria-label="Sort" value={sort} onChange={(e) => setSort(e.target.value as Sort)} className={`${pill} ml-auto`}>
                  {SORTS.map((s) => (
                    <option key={s} value={s}>
                      Sort: {s}
                    </option>
                  ))}
                </select>
              </div>
              <p className="mt-3 text-xs leading-4 font-semibold text-[color:var(--color-banner-text)]">
                All {people.length} applicants are verified and meet your requirements.
              </p>
              {shown.length === 0 ? (
                <div className="mt-3 rounded-xl border border-dashed border-[color:var(--color-border-default)] p-8 text-center text-sm text-[color:var(--color-text-secondary)]">
                  {tab === "shortlist"
                    ? "No one is shortlisted yet. Tap the star on an applicant to keep them here."
                    : "No applicants match these filters."}
                </div>
              ) : (
                <ul className="mt-3 flex flex-col gap-3">
                  {shown.map((a) => (
                    <ApplicantCard
                      key={a.id}
                      a={a}
                      selected={selected.includes(a.id)}
                      shortlisted={shortlist.includes(a.id)}
                      full={full}
                      onSelect={() => toggleSelect(a.id)}
                      onShortlist={() => toggleShortlist(a.id)}
                      onView={() => setViewing(a.id)}
                    />
                  ))}
                </ul>
              )}
              {hidden > 0 ? (
                <button type="button" onClick={() => setShowAll(true)} className="mt-4 text-xs leading-4 font-bold text-[color:var(--color-text-link)]">
                  Show {hidden} more applicants
                </button>
              ) : null}
            </>
          )}
        </div>

        <aside className="flex flex-col gap-4">
          {people.length > 0 ? (
            <div className={`${card} p-5`}>
              <div className="flex items-center justify-between">
                <span className="text-sm leading-5 font-bold text-[color:var(--color-text-primary)]">Your team</span>
                <span className="text-xs leading-4 font-bold text-[color:var(--color-text-link)]">
                  {team.length} of {SLOTS}
                </span>
              </div>
              <div className="mt-2 h-1.5 rounded-full bg-[color:var(--color-tab-track)]">
                <div className="h-full rounded-full bg-[color:var(--color-control-trust)]" style={{ width: `${(team.length / SLOTS) * 100}%` }} />
              </div>
              <ul className="mt-4 flex flex-col gap-3">
                {team.map((a) => (
                  <li key={a.id} className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-xs leading-4 font-semibold text-[color:var(--color-text-primary)]">
                      <span className="grid size-6 place-items-center rounded-full bg-[color:var(--color-control-trust)] text-[10px] font-bold text-white">
                        {a.initials}
                      </span>
                      {a.name}
                    </span>
                    <button type="button" onClick={() => toggleSelect(a.id)} className="text-xs leading-4 font-bold text-[color:var(--color-text-link)]">
                      Remove
                    </button>
                  </li>
                ))}
                {Array.from({ length: remaining }).map((_, i) => (
                  <li key={i} className={`flex items-center gap-2 text-xs leading-4 ${grayText}`}>
                    <span className="size-6 rounded-full border border-dashed border-[color:var(--color-border-default)]" />
                    Open place
                  </li>
                ))}
              </ul>
              <button
                type="button"
                disabled={team.length === 0}
                onClick={() => setNotice("Confirming the team is the next screen, which isn't built yet.")}
                className="mt-4 h-10 w-full rounded-[var(--radius-md)] bg-[color:var(--color-primary)] text-xs font-bold text-white disabled:opacity-50"
              >
                Confirm team
              </button>
              <p className={`mt-2 text-[11px] leading-4 ${grayText}`}>
                {remaining > 0
                  ? `Select ${remaining} more to confirm your team. You can also go ahead with fewer.`
                  : "Your team is full. Confirm to continue."}
              </p>
              {notice ? (
                <p role="status" className="mt-2 rounded-[var(--radius-md)] bg-[color:var(--color-banner-bg)] px-3 py-2 text-[11px] leading-4 font-bold text-[color:var(--color-banner-text)]">
                  {notice}
                </p>
              ) : null}
            </div>
          ) : null}
          <HowRatings />
        </aside>
      </div>

      {viewed ? (
        <EnumeratorProfile
          e={profileFor(viewed)}
          onClose={() => setViewing(null)}
          actions={
            <>
              <button type="button" className={outline}>
                Message
              </button>
              <button type="button" onClick={() => toggleShortlist(viewed.id)} aria-pressed={shortlist.includes(viewed.id)} className={outline}>
                {shortlist.includes(viewed.id) ? "★ Shortlisted" : "☆ Shortlist"}
              </button>
              <button
                type="button"
                onClick={() => toggleSelect(viewed.id)}
                disabled={!selected.includes(viewed.id) && full}
                className={primary}
              >
                {selected.includes(viewed.id) ? "✓ Selected" : "Select"}
              </button>
            </>
          }
        />
      ) : null}
    </div>
  );
}