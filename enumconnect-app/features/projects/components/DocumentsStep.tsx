"use client";

import { useState, type DragEvent, type ReactNode } from "react";
import type { QuestionSection } from "@/features/projects/components/QuestionnaireStep";
import { Msg, grayText } from "@/features/projects/components/WizardParts";

export type DocumentFile = { name: string; size: number };
export type OtherDocument = { id: string; title: string };

export type DocumentsValue = {
  documents: Record<string, DocumentFile | undefined>;
  otherDocuments: OtherDocument[];
    studyType: string;
  respondents: string;
  method: string;
  state: string;
  lgas: string[];
  questionMode: "build" | "upload";
  questionnaireFile: string;
  sections: QuestionSection[];
};

type Status = "not_uploaded" | "submitted" | "checked" | "more_info" | "added";

const STATUS: Record<Status, { label: string; cls: string }> = {
  not_uploaded: { label: "Not uploaded", cls: "bg-[color:var(--color-bg-subtle)] text-[color:var(--color-text-secondary)]" },
  submitted: { label: "Submitted", cls: "bg-[#e3f2ff] text-[#1d5fbf]" },
  checked: { label: "Checked for completeness", cls: "bg-[color:var(--color-banner-bg)] text-[color:var(--color-banner-text)]" },
  more_info: { label: "More information required", cls: "bg-[#fef3e2] text-[#b45309]" },
  added: { label: "Added", cls: "bg-[color:var(--color-banner-bg)] text-[color:var(--color-banner-text)]" },
};

const REQUIRED_DOCS = [
  { id: "ethics", title: "Ethics approval", required: "Required" },
  { id: "intro", title: "Introduction letter from your institution", required: "Required" },
  { id: "site", title: "Site permission", required: "Required for your sites" },
  { id: "consent", title: "Participant information and consent form", required: "Required" },
];

const METHOD_TEXT: Record<string, string> = {
  phone: "Face-to-face questionnaire on phone",
  paper: "Face-to-face questionnaire on paper",
  interviews: "Interviews or focus groups",
};

const MAX_BYTES = 10 * 1024 * 1024;
const uid = () => `d${Math.random().toString(36).slice(2, 8)}`;
const sizeText = (n: number) => (n >= 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);
const joinList = (items: string[]) =>
  items.length <= 1 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
const textBtn = "text-xs leading-4 font-bold text-[color:var(--color-text-link)]";

function DocCard({ title, required, status, children }: { title: string; required: string; status: Status; children: ReactNode }) {
  const s = STATUS[status];
  return (
    <div className="flex flex-col gap-3 rounded-[var(--radius-md)] border border-[color:var(--color-border)] p-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-sm leading-5 font-bold text-[color:var(--color-text-primary)]">{title}</div>
          <div className={`text-xs leading-4 ${grayText}`}>{required}</div>
        </div>
        <span className={`shrink-0 rounded-md px-2 py-0.5 text-[11px] leading-4 font-semibold ${s.cls}`}>{s.label}</span>
      </div>
      {children}
    </div>
  );
}

function Upload({
  id,
  file,
  error,
  onFile,
}: {
  id: string;
  file?: DocumentFile;
  error?: string;
  onFile: (id: string, file: File | undefined) => void;
}) {
  const drop = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    onFile(id, e.dataTransfer.files?.[0]);
  };
  return (
    <div className="flex flex-col gap-2">
      {file ? (
        <div className="flex items-center justify-between gap-3 rounded-[var(--radius-md)] bg-[color:var(--color-bg-subtle)] px-3 py-3">
          <span className="min-w-0">
            <span className="block truncate text-xs leading-4 font-bold text-[color:var(--color-text-primary)]">{file.name}</span>
            <span className={`block text-xs leading-4 ${grayText}`}>{sizeText(file.size)}</span>
          </span>
          <label className={`cursor-pointer ${textBtn}`}>
            Replace
            <input type="file" accept=".pdf,.jpg,.jpeg,.png" className="sr-only" onChange={(e) => onFile(id, e.target.files?.[0])} />
          </label>
        </div>
      ) : (
        <label
          onDragOver={(e) => e.preventDefault()}
          onDrop={drop}
          className="flex cursor-pointer flex-col items-center gap-1 rounded-[var(--radius-md)] border border-dashed border-[color:var(--color-border-default)] px-4 py-6 text-center"
        >
          <span className={textBtn}>Drop a file here or browse</span>
          <span className={`text-xs leading-4 ${grayText}`}>PDF, JPG or PNG, up to 10 MB</span>
          <input type="file" accept=".pdf,.jpg,.jpeg,.png" className="sr-only" onChange={(e) => onFile(id, e.target.files?.[0])} />
        </label>
      )}
      <Msg error={error} />
    </div>
  );
}

export function DocumentsStep({
  value,
  onChange,
  onEdit,
}: {
  value: DocumentsValue;
  onChange: (patch: Partial<DocumentsValue>) => void;
  onEdit: (step: number) => void;
}) {
  const [errors, setErrors] = useState<Record<string, string>>({});

  function pick(id: string, file: File | undefined) {
    if (!file) return;
    if (!/\.(pdf|jpe?g|png)$/i.test(file.name)) {
      setErrors((e) => ({ ...e, [id]: "Use a PDF, JPG or PNG file." }));
      return;
    }
    if (file.size > MAX_BYTES) {
      setErrors((e) => ({ ...e, [id]: "That file is larger than 10 MB." }));
      return;
    }
    setErrors((e) => ({ ...e, [id]: "" }));
    onChange({ documents: { ...value.documents, [id]: { name: file.name, size: file.size } } });
  }

  const qCount = value.sections.reduce((n, s) => n + s.questions.length, 0);
  const qReady = value.questionMode === "upload" ? !!value.questionnaireFile : qCount > 0;
  const sites =
    value.lgas.length > 0
      ? `Communities in ${joinList(value.lgas)} LGA${value.lgas.length === 1 ? "" : "s"}${value.state ? `, ${value.state}` : ""}`
      : value.state || "Not set";

  return (
    <div className="mt-6 flex flex-col gap-4">
      <p className={`text-sm leading-5 ${grayText}`}>
        Upload the documents that apply to your study. Our team checks each one before field passes are issued. Uploading a document is not the same as approval.
      </p>

      <div className="rounded-[var(--radius-md)] bg-[color:var(--color-bg-subtle)] p-4">
        <div className="flex items-center justify-between">
          <span className="text-xs leading-4 font-bold text-[color:var(--color-text-primary)]">Your study</span>
          <button type="button" onClick={() => onEdit(0)} className={textBtn}>
            Edit
          </button>
        </div>
        <dl className="mt-3 flex flex-col gap-2">
          {[
            ["Study type", value.studyType || "Not set"],
            ["Participants", value.respondents || "Not set"],
            ["Methods", METHOD_TEXT[value.method] ?? "Not set"],
            ["Sites", sites],
          ].map(([k, v]) => (
            <div key={k} className="grid grid-cols-[72px_minmax(0,1fr)] gap-3 text-xs leading-4 sm:grid-cols-[90px_minmax(0,1fr)] sm:gap-4">
              <dt className={grayText}>{k}</dt>
              <dd className="min-w-0 break-words text-[color:var(--color-text-body)]">{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      {REQUIRED_DOCS.map((d) => (
        <DocCard key={d.id} title={d.title} required={d.required} status={value.documents[d.id] ? "submitted" : "not_uploaded"}>
          <Upload id={d.id} file={value.documents[d.id]} error={errors[d.id]} onFile={pick} />
        </DocCard>
      ))}

      <DocCard title="Approved questionnaire" required="Required" status={qReady ? "added" : "not_uploaded"}>
        <div className="flex items-center justify-between gap-3 rounded-[var(--radius-md)] bg-[color:var(--color-bg-subtle)] px-3 py-3">
          <span className="text-xs leading-4 font-semibold text-[color:var(--color-text-body)]">
            {value.questionMode === "upload"
              ? value.questionnaireFile || "No file chosen in step 4"
              : `From step 4 · ${qCount} question${qCount === 1 ? "" : "s"}`}
          </span>
          <button type="button" onClick={() => onEdit(3)} className={textBtn}>
            View
          </button>
        </div>
      </DocCard>

      {value.otherDocuments.map((d) => (
        <DocCard key={d.id} title={d.title || "Other document"} required="Optional" status={value.documents[d.id] ? "submitted" : "not_uploaded"}>
          <input
            aria-label="Document name"
            value={d.title}
            placeholder="Document name"
            onChange={(e) =>
              onChange({ otherDocuments: value.otherDocuments.map((x) => (x.id === d.id ? { ...x, title: e.target.value } : x)) })
            }
            className="h-11 w-full rounded-[var(--radius-md)] border border-[color:var(--color-border-default)] bg-[color:var(--color-bg-surface)] px-3 text-base outline-none"
          />
          <Upload id={d.id} file={value.documents[d.id]} error={errors[d.id]} onFile={pick} />
        </DocCard>
      ))}

      <button
        type="button"
        onClick={() => onChange({ otherDocuments: [...value.otherDocuments, { id: uid(), title: "" }] })}
        className={`${textBtn} self-start`}
      >
        + Add another document
      </button>

      <div className="rounded-[var(--radius-md)] bg-[#e3f2ff] px-4 py-3 text-xs leading-4 text-[#1d5fbf]">
        <p className="font-bold">Good to know</p>
        <p className="mt-1">
          EnumConnect membership, ethics approval, site permission and participant consent are four separate things. A field pass shows an enumerator is assigned to your project. It does not replace any of them.
        </p>
        <p className="mt-1">
          You can publish and recruit while documents are being checked. Field passes are issued once the required ones are checked.
        </p>
      </div>
    </div>
  );
}