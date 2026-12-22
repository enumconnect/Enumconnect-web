import type { Applicant } from "@/features/projects/data/applicants";
import { grayText } from "@/features/projects/components/WizardParts";

const outline =
  "h-8 rounded-[var(--radius-md)] border border-[color:var(--color-primary)] px-3 text-xs font-bold text-[color:var(--color-primary)]";

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="min-w-[64px] text-center">
      <div className="text-sm leading-5 font-bold text-[color:var(--color-text-primary)]">{value}</div>
      <div className={`text-[11px] leading-4 ${grayText}`}>{label}</div>
    </div>
  );
}

export function ApplicantCard({
  a,
  selected,
  shortlisted,
  full,
  onSelect,
  onShortlist,
  onView,
}: {
  a: Applicant;
  selected: boolean;
  shortlisted: boolean;
  full: boolean;
  onSelect: () => void;
  onShortlist: () => void;
  onView: () => void;
}) {
  const isNew = a.rating === null;
  return (
    <li
      className={`rounded-xl border bg-[color:var(--color-bg-surface)] p-4 ${
        selected ? "border-[color:var(--color-control-trust)]" : "border-[color:var(--color-border)]"
      }`}
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="flex min-w-0 items-center gap-3 lg:flex-1">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[color:var(--color-control-trust)] text-sm font-bold text-white">
            {a.initials}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1 text-sm leading-5 font-bold text-[color:var(--color-text-primary)]">
              {a.name}
              <span className="text-[color:var(--color-control-trust)]" aria-label="Verified">
                ✓
              </span>
            </div>
            <p className={`text-xs leading-4 ${grayText}`}>
              {a.lga} LGA · {a.languages.join(", ")}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 lg:flex-nowrap lg:gap-3">
          {isNew ? <Stat value="New" label="No ratings yet" /> : <Stat value={`★ ${a.rating}`} label="Rating" />}
          <Stat value={String(a.projects)} label="Projects" />
          <Stat value={a.completion !== null ? `${a.completion}%` : "–"} label="Completion" />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onShortlist}
            aria-pressed={shortlisted}
            aria-label={shortlisted ? `Remove ${a.name} from shortlist` : `Shortlist ${a.name}`}
            className="px-1 text-base leading-none text-[color:var(--color-primary)]"
          >
            {shortlisted ? "★" : "☆"}
          </button>
          <button type="button" onClick={onView} className={outline}>
            View profile
          </button>
          {selected ? (
            <button
              type="button"
              onClick={onSelect}
              aria-pressed="true"
              className="h-8 rounded-[var(--radius-md)] bg-[color:var(--color-banner-bg)] px-3 text-xs font-bold text-[color:var(--color-banner-text)]"
            >
              ✓ Selected
            </button>
          ) : (
            <button
              type="button"
              onClick={onSelect}
              disabled={full}
              title={full ? "Your team is full" : undefined}
              className="h-8 rounded-[var(--radius-md)] bg-[color:var(--color-primary)] px-3 text-xs font-bold text-white disabled:opacity-50"
            >
              Select
            </button>
          )}
        </div>
      </div>
      {a.quote ? (
        <p className={`mt-3 rounded-[var(--radius-md)] bg-[color:var(--color-bg-subtle)] px-3 py-2 text-xs leading-4 ${grayText}`}>
          “{a.quote}”
        </p>
      ) : null}
      {isNew ? <p className={`mt-2 text-[11px] leading-4 ${grayText}`}>New enumerators have no ratings yet.</p> : null}
    </li>
  );
}