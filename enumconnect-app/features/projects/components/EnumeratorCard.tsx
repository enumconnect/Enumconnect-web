import { PROJECT, type Enumerator } from "@/features/projects/data/enumerators";
import { grayText } from "@/features/projects/components/WizardParts";

const chip = "rounded-md px-2 py-0.5 text-[11px] leading-4 font-semibold";
const link = "text-xs leading-4 font-bold text-[color:var(--color-text-link)]";

export function EnumeratorCard({
  e,
  invited,
  saved,
  onInvite,
  onSave,
  onView,
}: {
  e: Enumerator;
  invited?: string;
  saved: boolean;
  onInvite: () => void;
  onSave: () => void;
  onView: () => void;
}) {
  const type = PROJECT.type.toLowerCase();
  const place = `${e.lga}, ${e.state}${e.distanceKm !== undefined ? ` (${e.distanceKm} km)` : ""}`;
  return (
    <li className="flex flex-wrap gap-3 rounded-xl border border-[color:var(--color-border)] bg-[color:var(--color-bg-surface)] p-4 sm:gap-4">
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[color:var(--color-control-trust)] text-sm font-bold text-white">
        {e.initials}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm leading-5 font-bold text-[color:var(--color-text-primary)]">{e.name}</span>
          <span className={`${chip} bg-[color:var(--color-banner-bg)] text-[color:var(--color-banner-text)]`}>Verified</span>
          {e.isNew ? <span className={`${chip} bg-[#e3f2ff] text-[#1d5fbf]`}>New to EnumConnect</span> : null}
        </div>
        <p className={`mt-1 text-xs leading-4 ${grayText}`}>
          {place} · {e.languages.join(", ")}
        </p>
        <p className="mt-1 text-xs leading-4 text-[color:var(--color-text-body)]">
          {e.rating !== null ? (
            <>
              <span className="text-[color:var(--color-amber)]">★</span> {e.rating} ({e.projects} projects) · {e.onTime}% on time
            </>
          ) : (
            e.projects > 0
  ? `★ No ratings yet (${e.projects} projects) · ${e.onTime}% on time`
  : "☆ New"
          )}
        </p>
        {e.similarDone > 0 ? (
          <p className="mt-1 text-xs leading-4 font-semibold text-[color:var(--color-banner-text)]">
            ✓ {e.similarDone} {type}
            {e.similarDone === 1 ? "" : "s"} done · matches your project
          </p>
        ) : null}
        <div className="mt-2 flex flex-wrap gap-2">
          {e.fieldworkTypes.map((t) => (
            <span key={t} className={`${chip} bg-[color:var(--color-bg-subtle)] text-[color:var(--color-text-secondary)]`}>
              {t}
            </span>
          ))}
        </div>
      </div>
      <div className="flex w-full flex-row flex-wrap items-center justify-between gap-2 lg:w-auto lg:flex-col lg:items-end">
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" onClick={onView} className={link}>
            View profile
          </button>
          {invited ? (
            <span className={`${chip} bg-[#e3f2ff] text-[#1d5fbf]`}>{invited === "Invited just now" ? "Invited" : "Invited · waiting"}</span>
          ) : (
            <button
              type="button"
              onClick={onInvite}
              className="h-8 rounded-[var(--radius-md)] bg-[color:var(--color-primary)] px-3 text-xs font-bold text-white"
            >
              Invite to apply
            </button>
          )}
        </div>
        {invited && invited !== "Invited just now" ? <span className={`text-[11px] leading-4 ${grayText}`}>{invited}</span> : null}
        <button type="button" onClick={onSave} aria-pressed={saved} className={link}>
          {saved ? "★ Saved" : "☆ Save enumerator"}
          {saved && e.savedNote ? ` · ${e.savedNote}` : ""}
        </button>
      </div>
    </li>
  );
}