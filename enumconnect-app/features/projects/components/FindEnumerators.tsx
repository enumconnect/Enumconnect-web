"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { getNigerianLgas, nigerianStates } from "@/features/auth/lib/nigerianLocations";
import { EnumeratorCard } from "@/features/projects/components/EnumeratorCard";
import { EnumeratorProfile } from "@/features/projects/components/EnumeratorProfile";
import { LgaFilter } from "@/features/projects/components/LgaFilter";
import { Toast } from "@/features/projects/components/Toast";
import { Icon, SelectBox, card, grayText, labelCls } from "@/features/projects/components/WizardParts";
import { ENUMERATORS, LANGUAGE_OPTIONS, PROJECT, TYPE_OPTIONS } from "@/features/projects/data/enumerators";
import {
  EXPERIENCE_OPTIONS,
  NO_FILTERS,
  SORTS,
  lgaCounts,
  matches,
  sortList,
  type Filters,
  type Sort,
} from "@/features/projects/lib/findEnumerators";

const DEFAULT: Filters = {
  state: PROJECT.state,
  lgas: PROJECT.sites,
  includeNearby: true,
  languages: PROJECT.languages,
  types: [PROJECT.type],
  experience: "",
  available: PROJECT.dates,
};

const headerBtn =
  "inline-flex h-9 items-center rounded-[var(--radius-md)] border border-[color:var(--color-primary)] px-4 text-xs font-bold text-[color:var(--color-primary)]";

const toggleIn = (arr: string[], v: string) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

function Checks({
  title,
  options,
  value,
  onChange,
}: {
  title: string;
  options: string[];
  value: string[];
  onChange: (v: string[]) => void;
}) {
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className={labelCls}>{title}</legend>
      {options.map((o) => (
        <label key={o} className="flex cursor-pointer items-center gap-2 text-xs leading-4 text-[color:var(--color-text-body)]">
          <input
            type="checkbox"
            checked={value.includes(o)}
            onChange={() => onChange(toggleIn(value, o))}
            className="size-4 accent-[color:var(--color-primary)]"
          />
          {o}
        </label>
      ))}
    </fieldset>
  );
}

export function FindEnumerators() {
  const [filters, setFilters] = useState<Filters>(DEFAULT);
  const [sort, setSort] = useState<Sort>("Best match");
  const [invited, setInvited] = useState<Record<string, string>>(() =>
    Object.fromEntries(ENUMERATORS.filter((e) => e.invited).map((e) => [e.id, e.invited as string])),
  );
  const [saved, setSaved] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(ENUMERATORS.map((e) => [e.id, !!e.saved])),
  );
  const [viewing, setViewing] = useState<string | null>(null);
  const [toast, setToast] = useState("");

  const set = (patch: Partial<Filters>) => setFilters((f) => ({ ...f, ...patch }));
  const list = sortList(
    ENUMERATORS.filter((e) => matches(e, filters)),
    sort,
  );
  const counts = lgaCounts(ENUMERATORS, filters);
  const invite = (id: string) => {
    setInvited((m) => ({ ...m, [id]: "Invited just now" }));
    setToast("Invitation sent. They will get a message to apply.");
  };
  const save = (id: string) => {
    if (!saved[id]) setToast("Enumerator saved. Find them in Saved.");
    setSaved((m) => ({ ...m, [id]: !m[id] }));
  };
  const profile = ENUMERATORS.find((e) => e.id === viewing);
  const params = useParams<{ id: string }>();
  const savedCount = Object.values(saved).filter(Boolean).length;

  return (
    <div className="mx-auto w-full max-w-[1200px] px-6 pt-8 pb-16">
      <Link href="/researcher/projects" className="inline-flex items-center gap-1 text-xs leading-4 font-bold text-[color:var(--color-text-link)]">
        <Icon size={14}>
          <path d="M16 10H4M8 5l-4 5 4 5" />
        </Icon>
        {PROJECT.title}
      </Link>
      <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
        <div className="min-w-0">
          <div role="heading" aria-level={1} className="text-[clamp(26px,7vw,32px)] leading-tight font-extrabold text-[color:var(--color-text-link)]">
            Find enumerators
          </div>
          <p className={`mt-1 text-sm leading-5 ${grayText}`}>
            Filter field data collectors by project location and skills.
          </p>
        </div>
      <div className="flex flex-wrap items-center gap-3 self-start">
        <Link href="/researcher/projects/saved" className={headerBtn}>
          Saved ({savedCount})
        </Link>
        <Link href={`/researcher/projects/${params.id}/applicants`} className={headerBtn}>
          See applicants (7)
        </Link>
      </div>
      </div>

      <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-[256px_minmax(0,1fr)]">
        <aside className={`${card} flex flex-col gap-5 p-5`}>
          <div className="flex items-center justify-between">
            <span className="text-sm leading-5 font-bold text-[color:var(--color-text-primary)]">Filters</span>
            <button type="button" onClick={() => setFilters(NO_FILTERS)} className="text-xs leading-4 font-bold text-[color:var(--color-text-link)]">
              Clear all
            </button>
          </div>
          <SelectBox
            label="State"
            value={filters.state}
            onChange={(v) => set({ state: v, lgas: [] })}
            options={nigerianStates}
            placeholder="All states"
          />
          <LgaFilter
            state={filters.state}
            all={filters.state ? getNigerianLgas(filters.state) : []}
            selected={filters.lgas}
            counts={counts}
            sites={PROJECT.sites}
            nearby={filters.includeNearby}
            total={list.length}
            onSelected={(lgas) => set({ lgas })}
            onNearby={(includeNearby) => set({ includeNearby })}
          />
          <Checks title="Languages" options={LANGUAGE_OPTIONS} value={filters.languages} onChange={(languages) => set({ languages })} />
          <Checks title="Fieldwork type" options={TYPE_OPTIONS} value={filters.types} onChange={(types) => set({ types })} />
          <SelectBox label="Experience" value={filters.experience} onChange={(experience) => set({ experience })} options={EXPERIENCE_OPTIONS} placeholder="Any" />
          <SelectBox label="Availability" value={filters.available} onChange={(available) => set({ available })} options={[PROJECT.dates]} placeholder="Any time" />
        </aside>

        <section className="min-w-0">
          <div className="flex items-center justify-between gap-4">
            <div role="heading" aria-level={2} className="text-sm leading-5 font-bold text-[color:var(--color-text-primary)]">
              {list.length} enumerator{list.length === 1 ? "" : "s"} match{list.length === 1 ? "es" : ""}
            </div>
            <label className={`flex items-center gap-2 text-xs leading-4 ${grayText}`}>
              Sort by
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                className="h-8 rounded-[var(--radius-md)] border border-[color:var(--color-border-default)] bg-white px-2 text-xs text-[color:var(--color-text-primary)]"
              >
                {SORTS.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
          </div>
          <p className={`mt-1 text-xs leading-4 ${grayText}`}>
            Best match: similar work first, then ratings and projects completed. New enumerators are mixed in so they can get their first job.
          </p>

          {list.length === 0 ? (
            <div className="mt-4 rounded-xl border border-dashed border-[color:var(--color-border-default)] p-8 text-center text-sm text-[color:var(--color-text-secondary)]">
              No enumerators match these filters. Try clearing one of them.
            </div>
          ) : (
            <ul className="mt-4 flex flex-col gap-3">
              {list.map((e) => (
                <EnumeratorCard
                  key={e.id}
                  e={e}
                  invited={invited[e.id]}
                  saved={!!saved[e.id]}
                  onInvite={() => invite(e.id)}
                  onSave={() => save(e.id)}
                  onView={() => setViewing(e.id)}
                />
              ))}
            </ul>
          )}

          <div className="mt-4 rounded-[var(--radius-md)] bg-[#e3f2ff] px-4 py-3 text-xs leading-4 font-semibold text-[#1d5fbf]">
            Matched by project requirements and enumerator profiles.
          </div>
        </section>
      </div>

      {toast ? <Toast message={toast} onDone={() => setToast("")} /> : null}

      {profile ? (
        <EnumeratorProfile
          e={profile}
          invited={invited[profile.id]}
          saved={!!saved[profile.id]}
          onInvite={() => invite(profile.id)}
          onSave={() => save(profile.id)}
          onClose={() => setViewing(null)}
        />
      ) : null}
    </div>
  );
}