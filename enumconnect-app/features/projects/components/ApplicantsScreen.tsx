"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { ApplicantCard } from "@/features/projects/components/ApplicantCard";
import { EnumeratorProfile } from "@/features/projects/components/EnumeratorProfile";
import { Toast } from "@/features/projects/components/Toast";
import { Icon, card, grayText } from "@/features/projects/components/WizardParts";
import { APPLICANTS, CLOSES, PAY, SLOTS, profileFor, type Applicant } from "@/features/projects/data/applicants";
import { PROJECT } from "@/features/projects/data/enumerators";
import { formatNaira, projectCost } from "@/features/projects/lib/cost";

type Tab = "applicants" | "shortlist" | "details" | "messages";
const SORTS = ["Best match", "Highest rated", "Most projects"] as const;
type Sort = (typeof SORTS)[number];

const joinList = (items: string[]) =>
  items.length <= 1 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

const startLabel = (dates: string) => {
  const m = dates.match(/^(\d+) to \d+ (\w+)$/);
  return m ? `${m[1]} ${m[2]}` : dates;
};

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

function ConfirmTeamModal({
  team,
  others,
  onBack,
  onSend,
}: {
  team: Applicant[];
  others: number;
  onBack: () => void;
  onSend: () => void;
}) {
  const cost = projectCost(team.length, PAY);
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-[#00003d]/55" onClick={onBack}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-team-title"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-[440px] overflow-y-auto rounded-xl bg-white p-6 shadow-xl"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div id="confirm-team-title" className="text-base leading-6 font-bold text-[color:var(--color-text-primary)]">
              Confirm Your Team
            </div>
            <p className={`text-xs leading-4 ${grayText}`}>Review your selected enumerators and total cost.</p>
            <p className={`text-xs leading-4 ${grayText}`}>
              {PROJECT.title} · {team.length} of {SLOTS} places filled
            </p>
          </div>
          <button type="button" aria-label="Close" onClick={onBack} className="px-2 text-xl leading-none text-[color:var(--color-text-secondary)]">
            ×
          </button>
        </div>

        <div className="mt-4 text-xs leading-4 font-bold text-[color:var(--color-text-primary)]">Selected enumerators</div>
        <ul className="mt-2 flex flex-col gap-2 rounded-[var(--radius-md)] border border-[color:var(--color-border)] p-3">
          {team.map((a) => (
            <li key={a.id} className="flex items-center justify-between text-xs leading-4">
              <span className="flex items-center gap-2 text-[color:var(--color-text-body)]">
                <span className="grid size-5 place-items-center rounded-full bg-[color:var(--color-control-trust)] text-[9px] font-bold text-white">
                  {a.initials}
                </span>
                {a.name} · {a.lga}
              </span>
              <span className="font-semibold text-[color:var(--color-text-primary)]">{a.rating !== null ? `★ ${a.rating}` : "New"}</span>
            </li>
          ))}
        </ul>

        <div className="mt-4 text-xs leading-4 font-bold text-[color:var(--color-text-primary)]">Estimated cost</div>
        <div className="mt-2 flex flex-col gap-2 rounded-[var(--radius-md)] border border-[color:var(--color-border)] p-3 text-xs leading-4">
          <div className="flex justify-between">
            <span className={grayText}>Enumerator payments</span>
            <span className="font-semibold">{formatNaira(cost.fieldwork)}</span>
          </div>
          <div className="flex justify-between">
            <span className={grayText}>Service fee</span>
            <span className="font-semibold">{formatNaira(cost.fee)}</span>
          </div>
          <div className="flex justify-between border-t border-[color:var(--color-border)] pt-2 font-bold">
            <span>Total</span>
            <span>{formatNaira(cost.total)}</span>
          </div>
        </div>

        <div className="mt-4 rounded-[var(--radius-md)] bg-[#e3f2ff] p-3 text-xs leading-4 text-[#1d5fbf]">
          <p className="font-bold">What happens next</p>
          <ol className="mt-1 flex flex-col gap-1">
            <li>1. Each selected enumerator will receive an offer and have 48 hours to respond.</li>
            <li>2. Once they accept, you fund the project ({formatNaira(cost.total)}).</li>
            <li>
              3. Fieldwork starts on {startLabel(PROJECT.dates)}. The other {others} applicant{others === 1 ? " is" : "s are"} told they weren&apos;t picked this time.
            </li>
          </ol>
        </div>

        <div className="mt-5 flex items-center justify-end gap-4">
          <button type="button" onClick={onBack} className="text-xs leading-4 font-bold text-[color:var(--color-text-link)]">
            Back to applicants
          </button>
          <button type="button" autoFocus onClick={onSend} className={primary}>
            Send offers
          </button>
        </div>
      </div>
    </div>
  );
}

function OffersSentModal({ onFieldNotes, onFund, onClose }: { onFieldNotes: () => void; onFund: () => void; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-[#00003d]/55" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="offers-sent-title"
        onClick={(e) => e.stopPropagation()}
        className="w-[400px] rounded-xl bg-white p-6 shadow-xl"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div id="offers-sent-title" className="text-base leading-6 font-bold text-[color:var(--color-text-primary)]">
              Offers Sent Successfully
            </div>
            <p className={`text-xs leading-4 ${grayText}`}>You can track responses from your project dashboard.</p>
          </div>
          <button type="button" aria-label="Close" onClick={onClose} className="px-2 text-xl leading-none text-[color:var(--color-text-secondary)]">
            ×
          </button>
        </div>
        <div className="mt-5 flex items-center justify-center gap-3">
          <button type="button" onClick={onFieldNotes} className={outline}>
            Add field instructions
          </button>
          <button type="button" autoFocus onClick={onFund} className={primary}>
            Fund project
          </button>
        </div>
      </div>
    </div>
  );
}

function FieldInstructionsModal({
  value,
  onChange,
  onSave,
  onClose,
}: {
  value: string;
  onChange: (v: string) => void;
  onSave: () => void;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-[#00003d]/55" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="field-instructions-title"
        onClick={(e) => e.stopPropagation()}
        className="w-[440px] rounded-xl bg-white p-6 shadow-xl"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div id="field-instructions-title" className="text-base leading-6 font-bold text-[color:var(--color-text-primary)]">
              Field Instructions (Optional)
            </div>
            <p className={`text-xs leading-4 ${grayText}`}>Share additional guidance enumerators need before starting fieldwork.</p>
          </div>
          <button type="button" aria-label="Close" onClick={onClose} className="px-2 text-xl leading-none text-[color:var(--color-text-secondary)]">
            ×
          </button>
        </div>
        <textarea
          aria-label="Field instructions"
          rows={5}
          maxLength={600}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="e.g., Check-in time, meeting point, dress code, or local contact person…"
          className="mt-4 w-full resize-y rounded-[var(--radius-md)] border border-[color:var(--color-border-default)] px-3 py-3 text-sm outline-none focus:border-[color:var(--color-border-focus)]"
        />
        <p className={`mt-1 text-xs leading-4 ${grayText}`}>Keep instructions brief and relevant to the assignment.</p>
        <div className="mt-4 flex justify-end">
          <button type="button" onClick={onSave} className={primary}>
            Save Instructions
          </button>
        </div>
      </div>
    </div>
  );
}

export function ApplicantsScreen({ empty = false }: { empty?: boolean }) {
  const people = empty ? [] : APPLICANTS;
  const params = useParams<{ id: string }>();
  const [tab, setTab] = useState<Tab>("applicants");
  const [lga, setLga] = useState("");
  const [language, setLanguage] = useState("");
  const [rating, setRating] = useState("");
  const [sort, setSort] = useState<Sort>("Best match");
  const [selected, setSelected] = useState<string[]>(empty ? [] : ["ibrahim", "aisha"]);
  const [shortlist, setShortlist] = useState<string[]>(empty ? [] : ["fatima"]);
  const [showAll, setShowAll] = useState(false);
  const [viewing, setViewing] = useState<string | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [notice, setNotice] = useState("");
  const [offersSent, setOffersSent] = useState(false);
  const [offersModal, setOffersModal] = useState(false);
  const [fieldModal, setFieldModal] = useState(false);
  const [instructions, setInstructions] = useState("");
  const [toast, setToast] = useState("");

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

  const toggleSelect = (id: string) => {
    if (offersSent) return;
    if (!selected.includes(id) && selected.length < SLOTS) {
      const name = people.find((a) => a.id === id)?.name;
      if (name) setToast(`${name} added to your selection.`);
    }
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : s.length < SLOTS ? [...s, id] : s));
  };
  const fundMessage = "Funding is the next screen (07 · Fund the project), which isn't built yet.";
  const total = projectCost(team.length, PAY).total;
  const toggleShortlist = (id: string) =>
    setShortlist((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  const tabs: [Tab, string][] = [
    ["applicants", `Applicants (${people.length})`],
    ["shortlist", `Shortlist (${shortlist.length})`],
    ["details", "Project Details"],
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
        <span className="rounded-md bg-[#e3f2ff] px-2 py-0.5 text-[11px] leading-4 font-semibold text-[#1d5fbf]">Open</span>
      </div>
      <p className={`mt-1 text-sm leading-5 ${grayText}`}>
        {PROJECT.state} · {joinList(PROJECT.sites)} LGAs · {PROJECT.dates} · {SLOTS} enumerators × {formatNaira(PAY)} · applications close {CLOSES}
      </p>

      {offersSent ? (
        <div className="mt-4 flex items-center justify-between gap-6 rounded-xl border border-[#f4d9b0] bg-[#fef3e2] px-4 py-3">
          <div>
            <div className="text-xs leading-4 font-bold text-[color:var(--color-text-primary)]">Offers sent. Fund your project to start fieldwork.</div>
            <p className="text-[11px] leading-4 text-[#b45309]">
              Pay {formatNaira(total)} so your team can start on {startLabel(PROJECT.dates)}. Enumerators are only paid after you approve their work.
            </p>
          </div>
          <button type="button" onClick={() => setNotice(fundMessage)} className="h-9 shrink-0 rounded-[var(--radius-md)] bg-[color:var(--color-primary)] px-4 text-xs font-bold text-white">
            Fund project
          </button>
        </div>
      ) : null}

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
              {tab === "details" ? "Project Details" : "Messages"} will be built from its own design.
            </div>
          ) : (
            <>
              <div className="mb-4">
                <div role="heading" aria-level={2} className="text-base leading-6 font-bold text-[color:var(--color-text-primary)]">
                  Project Applicants
                </div>
                <p className={`text-xs leading-4 ${grayText}`}>Review applicants and select the best fit for your project.</p>
              </div>
              {people.length === 0 ? (
                <div className={`${card} flex flex-col items-center px-8 py-14 text-center`}>
                  <span className="grid size-14 place-items-center rounded-full bg-[color:var(--color-bg-selected)] text-xl font-bold text-[color:var(--color-primary)]">
                    0
                  </span>
                  <div className="mt-4 text-base leading-6 font-bold text-[color:var(--color-text-primary)]">No Applications Yet</div>
                  <p className={`mt-2 max-w-[420px] text-sm leading-5 ${grayText}`}>
                    Invite enumerators to apply, or wait for applicants to discover your project.
                  </p>
                  <Link
                    href={`/researcher/projects/${params.id}/find-enumerators`}
                    className="mt-6 text-xs leading-4 font-bold text-[color:var(--color-text-link)]"
                  >
                    Find enumerators
                  </Link>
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
                    All applicants have verified profiles.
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
                          full={full || offersSent}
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
                    {offersSent ? null : (
                      <button type="button" onClick={() => toggleSelect(a.id)} className="text-xs leading-4 font-bold text-[color:var(--color-text-link)]">
                        Remove
                      </button>
                    )}
                  </li>
                ))}
                {Array.from({ length: offersSent ? 0 : remaining }).map((_, i) => (
                  <li key={i} className={`flex items-center gap-2 text-xs leading-4 ${grayText}`}>
                    <span className="size-6 rounded-full border border-dashed border-[color:var(--color-border-default)]" />
                    Open place
                  </li>
                ))}
              </ul>
              <button
                type="button"
                disabled={team.length === 0}
                onClick={() => (offersSent ? setNotice(fundMessage) : setConfirming(true))}
                className="mt-4 h-10 w-full rounded-[var(--radius-md)] bg-[color:var(--color-primary)] text-xs font-bold text-white disabled:opacity-50"
              >
                {offersSent ? "Fund project" : "Confirm team"}
              </button>
              <p className={`mt-2 text-[11px] leading-4 ${grayText}`}>
                {offersSent
                  ? "Offers sent. Enumerators have 48 hours to respond."
                  : remaining > 0
                  ? `Select ${remaining} more to confirm your team. You can also go ahead with fewer.`
                  : "Your team is full. Confirm your team to send offers."}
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
          title="Applicant Details"
          subtitle="Review this applicant's experience and skills before selecting."
          note={viewed.quote}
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
                disabled={offersSent || (!selected.includes(viewed.id) && full)}
                className={primary}
              >
                {selected.includes(viewed.id) ? "✓ Selected" : "Select"}
              </button>
              {selected.includes(viewed.id) && !offersSent ? (
                <button type="button" onClick={() => toggleSelect(viewed.id)} className={outline}>
                  Remove
                </button>
              ) : null}
            </>
          }
        />
      ) : null}

      {confirming ? (
        <ConfirmTeamModal
          team={team}
          others={people.length - team.length}
          onBack={() => setConfirming(false)}
          onSend={() => {
            setConfirming(false);
            setOffersSent(true);
            setOffersModal(true);
          }}
        />
      ) : null}

      {offersModal ? (
        <OffersSentModal
          onClose={() => setOffersModal(false)}
          onFieldNotes={() => {
            setOffersModal(false);
            setFieldModal(true);
          }}
          onFund={() => {
            setOffersModal(false);
            setNotice(fundMessage);
          }}
        />
      ) : null}

      {fieldModal ? (
        <FieldInstructionsModal
          value={instructions}
          onChange={setInstructions}
          onSave={() => {
            setFieldModal(false);
            setToast("Field instructions saved.");
          }}
          onClose={() => setFieldModal(false)}
        />
      ) : null}

      {toast ? <Toast message={toast} onDone={() => setToast("")} /> : null}
    </div>
  );
}