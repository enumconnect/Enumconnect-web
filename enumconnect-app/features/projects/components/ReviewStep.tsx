"use client";

import { card, grayText } from "@/features/projects/components/WizardParts";
import { formatNaira, projectCost } from "@/features/projects/lib/cost";

export type ReviewValue = {
  title: string;
  topic: string;
  objective: string;
  state: string;
  lgas: string[];
  respondents: string;
  enumerators: number;
  pay: string;
  startDate: string;
  endDate: string;
  method: string;
  languages: string[];
  education: string;
  experience: string;
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const METHOD_NAMES: Record<string, string> = {
  phone: "Phone or tablet",
  paper: "Paper",
  interviews: "Interviews or focus groups",
};

const num = (v: string) => Number(v.replace(/\D/g, "")) || 0;
const joinList = (items: string[]) =>
  items.length <= 1 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

function formatRange(start: string, end: string) {
  if (!start || !end) return "";
  const [ay, am, ad] = start.split("-").map(Number);
  const [by, bm, bd] = end.split("-").map(Number);
  const days = Math.round((Date.parse(end) - Date.parse(start)) / 86400000) + 1;
  const text =
    ay === by && am === bm
      ? `${ad} to ${bd} ${MONTHS[bm - 1]} ${by}`
      : `${ad} ${MONTHS[am - 1]} ${ay} to ${bd} ${MONTHS[bm - 1]} ${by}`;
  return days > 0 ? `${text} · ${plural(days, "day")}` : text;
}

function Summary({ title, onEdit, rows }: { title: string; onEdit: () => void; rows: [string, string][] }) {
  return (
    <div className={`${card} p-5`}>
      <div className="flex items-center justify-between">
        <div className="text-sm leading-5 font-bold text-[color:var(--color-text-primary)]">{title}</div>
        <button type="button" onClick={onEdit} className="text-xs leading-4 font-bold text-[color:var(--color-text-link)]">
          Edit
        </button>
      </div>
      <dl className="mt-3 flex flex-col gap-2">
        {rows.map(([k, v]) => (
          <div key={k} className="grid grid-cols-[80px_minmax(0,1fr)] gap-3 text-xs leading-4 sm:grid-cols-[110px_minmax(0,1fr)] sm:gap-4">
            <dt className={grayText}>{k}</dt>
            <dd className="min-w-0 break-words text-[color:var(--color-text-body)]">{v || "Not set"}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function ReviewStep({ value, onEdit }: { value: ReviewValue; onEdit: (step: number) => void }) {
  const pay = num(value.pay);
  const cost = projectCost(value.enumerators, pay);
  const where = [value.state, value.lgas.length > 0 ? `${joinList(value.lgas)} LGA${value.lgas.length === 1 ? "" : "s"}` : ""]
    .filter(Boolean)
    .join(" · ");
  const experience = value.experience.replace(/^At least (\d+) past/, "$1+ past");
  const who = [joinList(value.languages), value.education, experience].filter(Boolean).join(" · ");

  return (
    <div className="mt-6 flex flex-col gap-4">
      <p className={`text-sm leading-5 ${grayText}`}>
        Check everything before you publish. Verified enumerators who match will be able to apply.
      </p>
      <Summary
        title="Basics"
        onEdit={() => onEdit(0)}
        rows={[
          ["Title", value.title],
          ["Topic", value.topic],
          ["Objective", value.objective],
        ]}
      />
      <Summary
        title="Location and people"
        onEdit={() => onEdit(1)}
        rows={[
          ["Where", where],
          ["Respondents", num(value.respondents) > 0 ? `${num(value.respondents).toLocaleString("en-NG")} households` : ""],
          ["Team", pay > 0 ? `${plural(value.enumerators, "enumerator")} · ${formatNaira(pay)} each` : ""],
        ]}
      />
      <Summary
        title="Requirements and dates"
        onEdit={() => onEdit(2)}
        rows={[
          ["Dates", formatRange(value.startDate, value.endDate)],
          ["Method", METHOD_NAMES[value.method] ?? ""],
          ["Who can apply", who],
        ]}
      />

      <div className={`${card} p-5`}>
        <div className="text-sm leading-5 font-bold text-[color:var(--color-text-primary)]">Project cost</div>
        <div className="mt-3 flex flex-col gap-3">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-xs leading-4 font-semibold text-[color:var(--color-text-body)]">Fieldwork cost</div>
              <div className={`text-xs leading-4 ${grayText}`}>
                {plural(value.enumerators, "enumerator")} × {formatNaira(pay)}. All of this goes to your enumerators.
              </div>
            </div>
            <div className="text-xs leading-4 font-semibold text-[color:var(--color-text-body)]">{formatNaira(cost.fieldwork)}</div>
          </div>
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-xs leading-4 font-semibold text-[color:var(--color-text-body)]">Service fee (10%)</div>
              <div className={`text-xs leading-4 ${grayText}`}>Verification, matching, support and payment handling.</div>
            </div>
            <div className="text-xs leading-4 font-semibold text-[color:var(--color-text-body)]">{formatNaira(cost.fee)}</div>
          </div>
          <div className="flex items-center justify-between border-t border-[color:var(--color-border)] pt-3">
            <div className="text-xs leading-4 font-bold text-[color:var(--color-text-primary)]">Total project cost</div>
            <div className="text-xl leading-7 font-extrabold text-[color:var(--color-text-primary)]">{formatNaira(cost.total)}</div>
          </div>
        </div>
      </div>

      <div className="rounded-[var(--radius-md)] bg-[#e3f2ff] px-4 py-3 text-xs leading-4 font-semibold text-[#1d5fbf]">
        You don&apos;t pay now. Enumerators apply, you choose your team, then you fund the project and fieldwork starts.
      </div>
    </div>
  );
}