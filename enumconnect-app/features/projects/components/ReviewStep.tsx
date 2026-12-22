"use client";

import { DOC_STATUS, REQUIRED_DOCS, type DocumentFile, type OtherDocument } from "@/features/projects/components/DocumentsStep";
import type { QuestionSection } from "@/features/projects/components/QuestionnaireStep";
import { formatNaira, projectCost } from "@/features/projects/lib/cost";

export type ReviewValue = {
  title: string;
  topic: string;
  studyType: string;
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
  fieldInstructions: string;
  questionMode: "" | "build" | "upload";
  questionnaireFile: string;
  consent: string;
  sections: QuestionSection[];
  documents: Record<string, DocumentFile | undefined>;
  otherDocuments: OtherDocument[];
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const gray = "text-[color:var(--color-text-secondary)]";

const num = (v: string) => Number(v.replace(/\D/g, "")) || 0;
const joinList = (items: string[]) =>
  items.length <= 1 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

function formatRange(start: string, end: string) {
  if (!start || !end) return "";
  const [ay, am, ad] = start.split("-").map(Number);
  const [by, bm, bd] = end.split("-").map(Number);
  return ay === by && am === bm
    ? `${ad} to ${bd} ${MONTHS[bm - 1]} ${by}`
    : `${ad} ${MONTHS[am - 1]} ${ay} to ${bd} ${MONTHS[bm - 1]} ${by}`;
}

function Summary({ title, onEdit, rows }: { title: string; onEdit: () => void; rows: [string, string][] }) {
  return (
    <div className="rounded-xl border border-[color:var(--color-border)] bg-[color:var(--color-bg-surface)] p-5">
      <div className="flex items-center justify-between">
        <div className="text-sm leading-5 font-bold text-[color:var(--color-text-primary)]">{title}</div>
        <button type="button" onClick={onEdit} className="text-xs leading-4 font-bold text-[color:var(--color-text-link)]">
          Edit
        </button>
      </div>
      <dl className="mt-3 flex flex-col gap-2">
        {rows.map(([k, v]) => (
          <div key={k} className="grid grid-cols-[minmax(90px,150px)_minmax(0,1fr)] gap-3 text-xs leading-4 sm:gap-4">
            <dt className={gray}>{k}</dt>
            <dd className="min-w-0 truncate text-[color:var(--color-text-body)]">{v || "Not set"}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function ReviewStep({ value, onEdit }: { value: ReviewValue; onEdit: (step: number) => void }) {
  const pay = num(value.pay);
  const cost = projectCost(value.enumerators, pay);
  const qCount = value.sections.reduce((n, s) => n + s.questions.length, 0);
  const questionnaire =
    value.questionMode === "upload"
      ? `Upload a File${value.questionnaireFile ? ` · ${value.questionnaireFile}` : ""}`
      : value.questionMode === "build"
        ? `Build From Scratch · ${plural(qCount, "question")}`
        : "";
  const qReady = value.questionMode === "upload" ? !!value.questionnaireFile : value.questionMode === "build" && qCount > 0;
  const statusOf = (f?: DocumentFile) => (f ? DOC_STATUS[f.status ?? "submitted"] : DOC_STATUS.not_uploaded);
  const documents: [string, string][] = [
    ...REQUIRED_DOCS.map((d): [string, string] => [d.short, statusOf(value.documents[d.id])]),
    ["Approved questionnaire", qReady ? DOC_STATUS.submitted : DOC_STATUS.not_uploaded],
    ...value.otherDocuments.map((d): [string, string] => [d.title || "Other document", statusOf(value.documents[d.id])]),
  ];

  return (
    <div className="mt-6 flex flex-col gap-4">
      <Summary
        title="Project Basics"
        onEdit={() => onEdit(0)}
        rows={[
          ["Project title", value.title],
          ["Research topic", value.topic],
          ["Study type", value.studyType],
          ["Objective", value.objective],
        ]}
      />
      <Summary
        title="Location and People"
        onEdit={() => onEdit(1)}
        rows={[
          [
            "Locations",
            [value.state, value.lgas.length > 0 ? `${joinList(value.lgas)} LGA${value.lgas.length === 1 ? "" : "s"}` : ""]
              .filter(Boolean)
              .join(" · "),
          ],
          ["Respondents", value.respondents],
          ["Enumerators", value.enumerators > 0 ? plural(value.enumerators, "enumerator") : ""],
        ]}
      />
      <Summary
        title="Requirements and Dates"
        onEdit={() => onEdit(2)}
        rows={[
          ["Project date", formatRange(value.startDate, value.endDate)],
          ["Collection method", value.method],
          ["Languages", value.languages.join(", ")],
          ["Education", value.education || "No minimum"],
          ["Experience", value.experience || "No experience needed"],
          ["Field instructions", value.fieldInstructions],
        ]}
      />
      <Summary
        title="Research Questionnaire"
        onEdit={() => onEdit(3)}
        rows={[
          ["Questionnaire method", questionnaire],
          ["Consent statement", value.consent],
        ]}
      />
      <Summary title="Research Documents" onEdit={() => onEdit(4)} rows={documents} />

      <div className="rounded-xl border border-[color:var(--color-border)] bg-[color:var(--color-bg-surface)] p-5">
        <div className="text-sm leading-5 font-bold text-[color:var(--color-text-primary)]">Project Cost</div>
        <div className="mt-3 flex flex-col gap-3 text-xs leading-4">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-[color:var(--color-text-body)]">Enumerator payments</span>
            <span className="font-semibold text-[color:var(--color-text-body)]">{formatNaira(cost.fieldwork)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-semibold text-[color:var(--color-text-body)]">Service fee</span>
            <span className="font-semibold text-[color:var(--color-text-body)]">{formatNaira(cost.fee)}</span>
          </div>
          <div className="flex items-center justify-between border-t border-[color:var(--color-border)] pt-3">
            <span className="font-bold text-[color:var(--color-text-primary)]">Estimated total</span>
            <span className="text-xl leading-7 font-extrabold text-[color:var(--color-text-primary)]">{formatNaira(cost.total)}</span>
          </div>
        </div>
      </div>

      <div className="rounded-[var(--radius-md)] bg-[#e3f2ff] px-4 py-3 text-xs leading-4 font-semibold text-[#1d5fbf]">
        Review your estimated project cost and applicable fees before publishing.
      </div>
    </div>
  );
}