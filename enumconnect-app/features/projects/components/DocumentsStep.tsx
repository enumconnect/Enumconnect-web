"use client";

import { useState, type DragEvent, type ReactNode } from "react";
import { Note } from "@/features/projects/components/FieldBits";
import type { QuestionSection } from "@/features/projects/components/QuestionnaireStep";

export type DocStatus = "submitted" | "approved" | "action_needed";
export type DocumentFile = {
  name: string;
  size: number;
  url?: string;
  status?: DocStatus;
  detail?: string;
  feedback?: string;
};
export type OtherDocument = { id: string; title: string };

export type DocumentsValue = {
  documents: Record<string, DocumentFile | undefined>;
  otherDocuments: OtherDocument[];
  questionMode: "" | "build" | "upload";
  questionnaireFile: string;
  sections: QuestionSection[];
};

export const DOC_STATUS = {
  not_uploaded: "Not uploaded",
  submitted: "Submitted",
  approved: "Approved",
  action_needed: "Action needed",
} as const;
type StatusKey = keyof typeof DOC_STATUS;

export const REQUIRED_DOCS = [
  { id: "ethics", title: "Ethics approval", short: "Ethics approval", required: "Required" },
  { id: "intro", title: "Introduction letter from your institution", short: "Introduction letter", required: "Required" },
  { id: "site", title: "Site permission", short: "Site permission", required: "Required" },
  { id: "consent", title: "Participant information and consent form", short: "Participant consent form", required: "Required" },
];

const CHIP: Record<StatusKey, string> = {
  not_uploaded: "bg-[color:var(--color-bg-subtle)] text-[color:var(--color-text-secondary)]",
  submitted: "bg-[#e3f2ff] text-[#1d5fbf]",
  approved: "bg-[color:var(--color-banner-bg)] text-[color:var(--color-banner-text)]",
  action_needed: "bg-[#fef3e2] text-[#b45309]",
};

const MAX_BYTES = 10 * 1024 * 1024;
const uid = () => `d${Math.random().toString(36).slice(2, 8)}`;
const sizeText = (n: number) => (n >= 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);
const safeUrl = (f: File) => {
  try {
    return URL.createObjectURL(f);
  } catch {
    return undefined;
  }
};
const gray = "text-[color:var(--color-text-secondary)]";
const textBtn = "text-xs leading-4 font-bold text-[color:var(--color-text-link)]";

function DocCard({
  title,
  required,
  status,
  warn,
  children,
}: {
  title: string;
  required: string;
  status: StatusKey;
  warn?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={`flex flex-col gap-3 rounded-[var(--radius-md)] border p-4 ${
        warn ? "border-[#e8a15a]" : "border-[color:var(--color-border)]"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-sm leading-5 font-bold text-[color:var(--color-text-primary)]">{title}</div>
          <div className={`text-xs leading-4 ${gray}`}>{required}</div>
        </div>
        <span className={`shrink-0 rounded-md px-2 py-0.5 text-[11px] leading-4 font-semibold ${CHIP[status]}`}>{DOC_STATUS[status]}</span>
      </div>
      {children}
    </div>
  );
}

function Dropzone({ onFile, error }: { onFile: (f: File | undefined) => void; error?: string }) {
  const drop = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    onFile(e.dataTransfer.files?.[0]);
  };
  return (
    <div className="flex flex-col gap-2">
      <label
        onDragOver={(e) => e.preventDefault()}
        onDrop={drop}
        className={`flex cursor-pointer flex-col items-center gap-1 rounded-[var(--radius-md)] border border-dashed px-4 py-6 text-center ${
          error ? "border-[color:var(--color-border-error)]" : "border-[color:var(--color-border-default)]"
        }`}
      >
        <span className={textBtn}>Drag and drop files here or browse</span>
        <span className={`text-[11px] leading-4 ${gray}`}>Supported formats: PDF or DOCX (max 10MB).</span>
        <input type="file" accept=".pdf,.docx" className="sr-only" onChange={(e) => onFile(e.target.files?.[0])} />
      </label>
      <Note error={error} />
    </div>
  );
}

function FileRow({
  file,
  onFile,
  onRemove,
  error,
}: {
  file: DocumentFile;
  onFile: (f: File | undefined) => void;
  onRemove: () => void;
  error?: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-3 rounded-[var(--radius-md)] bg-[color:var(--color-bg-subtle)] px-3 py-3">
        <span className="min-w-0">
          <span className="block truncate text-xs leading-4 font-bold text-[color:var(--color-text-primary)]">{file.name}</span>
          {file.detail ? <span className={`block text-[11px] leading-4 ${gray}`}>{file.detail}</span> : null}
        </span>
        <span className="flex shrink-0 items-center gap-4">
          {file.url ? (
            <a href={file.url} target="_blank" rel="noreferrer" className={textBtn}>
              View
            </a>
          ) : null}
          <label className={`cursor-pointer ${textBtn}`}>
            Replace
            <input type="file" accept=".pdf,.docx" className="sr-only" onChange={(e) => onFile(e.target.files?.[0])} />
          </label>
          <button type="button" onClick={onRemove} className="text-xs leading-4 font-bold text-[color:var(--color-border-error)]">
            Remove
          </button>
        </span>
      </div>
      <Note error={error} />
    </div>
  );
}

function StatusNote({ file }: { file: DocumentFile }) {
  const s = file.status ?? "submitted";
  if (s === "action_needed")
    return (
      <>
        {file.feedback ? (
          <p className="rounded-[var(--radius-md)] bg-[#fef3e2] px-3 py-2 text-xs leading-4 text-[#b45309]">{file.feedback}</p>
        ) : null}
        <p className={`text-[11px] leading-4 ${gray}`}>Review the feedback and provide the requested information.</p>
      </>
    );
  return (
    <p className={`text-[11px] leading-4 ${gray}`}>
      {s === "approved" ? "Your document has been added to your project." : "Your document is under review."}
    </p>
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
  const [removing, setRemoving] = useState<{ id: string; title: string } | null>(null);

  function put(id: string, file: File) {
    const prev = value.documents[id];
    if (prev?.url) {
      try {
        URL.revokeObjectURL(prev.url);
      } catch {
        /* nothing to release */
      }
    }
    return {
      ...value.documents,
      [id]: { name: file.name, size: file.size, url: safeUrl(file), status: "submitted" as const, detail: sizeText(file.size) },
    };
  }

  function check(id: string, file: File | undefined) {
    if (!file) return false;
    if (!/\.(pdf|docx)$/i.test(file.name)) {
      setErrors((e) => ({ ...e, [id]: "Upload a supported file format." }));
      return false;
    }
    if (file.size > MAX_BYTES) {
      setErrors((e) => ({ ...e, [id]: "That file is larger than 10 MB." }));
      return false;
    }
    setErrors((e) => ({ ...e, [id]: "" }));
    return true;
  }

  function pick(id: string, file: File | undefined) {
    if (file && check(id, file)) onChange({ documents: put(id, file) });
  }

  function addFromTop(file: File | undefined) {
    if (!file || !check("top", file)) return;
    const id = uid();
    onChange({
      otherDocuments: [...value.otherDocuments, { id, title: file.name.replace(/\.[^.]+$/, "") }],
      documents: put(id, file),
    });
  }

  function confirmRemove() {
    if (!removing) return;
    const { id } = removing;
    if (id === "questionnaire") {
      onChange({ questionMode: "", questionnaireFile: "" });
    } else {
      const prev = value.documents[id];
      if (prev?.url) {
        try {
          URL.revokeObjectURL(prev.url);
        } catch {
          /* nothing to release */
        }
      }
      const next = { ...value.documents };
      delete next[id];
      onChange({
        documents: next,
        otherDocuments: value.otherDocuments.filter((d) => d.id !== id),
      });
    }
    setRemoving(null);
  }

  const qCount = value.sections.reduce((n, s) => n + s.questions.length, 0);
  const qReady = value.questionMode === "upload" ? !!value.questionnaireFile : value.questionMode === "build" && qCount > 0;

  const card = (id: string, title: string, required: string) => {
    const file = value.documents[id];
    const status: StatusKey = file ? (file.status ?? "submitted") : "not_uploaded";
    return (
      <DocCard key={id} title={title} required={required} status={status} warn={status === "action_needed"}>
        {file ? (
          <>
            <FileRow
              file={file}
              error={errors[id] || undefined}
              onFile={(f) => pick(id, f)}
              onRemove={() => setRemoving({ id, title })}
            />
            <StatusNote file={file} />
          </>
        ) : (
          <Dropzone onFile={(f) => pick(id, f)} error={errors[id] || undefined} />
        )}
      </DocCard>
    );
  };

  return (
    <div className="mt-6 flex flex-col gap-4">
      <Dropzone onFile={addFromTop} error={errors.top || undefined} />

      {REQUIRED_DOCS.map((d) => card(d.id, d.title, d.required))}

      <DocCard title="Approved questionnaire" required="Required" status={qReady ? "submitted" : "not_uploaded"}>
        {qReady ? (
          <>
            <div className="flex items-center justify-between gap-3 rounded-[var(--radius-md)] bg-[color:var(--color-bg-subtle)] px-3 py-3">
              <span className="min-w-0 truncate text-xs leading-4 font-semibold text-[color:var(--color-text-body)]">
                {value.questionMode === "upload"
                  ? value.questionnaireFile
                  : `From step 4 · ${qCount} question${qCount === 1 ? "" : "s"}`}
              </span>
              <span className="flex shrink-0 items-center gap-4">
                <button type="button" onClick={() => onEdit(3)} className={textBtn}>
                  View
                </button>
                <button
                  type="button"
                  onClick={() => setRemoving({ id: "questionnaire", title: "Approved questionnaire" })}
                  className="text-xs leading-4 font-bold text-[color:var(--color-border-error)]"
                >
                  Remove
                </button>
              </span>
            </div>
            <p className={`text-[11px] leading-4 ${gray}`}>Your document is under review.</p>
          </>
        ) : (
          <div className="flex items-center justify-between gap-3 rounded-[var(--radius-md)] bg-[color:var(--color-bg-subtle)] px-3 py-3">
            <span className={`text-xs leading-4 ${gray}`}>Add your questionnaire in step 4.</span>
            <button type="button" onClick={() => onEdit(3)} className={textBtn}>
              Go to step 4
            </button>
          </div>
        )}
      </DocCard>

      {value.otherDocuments.map((d) => {
        const file = value.documents[d.id];
        return (
          <DocCard
            key={d.id}
            title={d.title || "Other document"}
            required="Optional"
            status={file ? (file.status ?? "submitted") : "not_uploaded"}
          >
            <input
              aria-label="Document name"
              value={d.title}
              placeholder="Document name"
              onChange={(e) =>
                onChange({ otherDocuments: value.otherDocuments.map((x) => (x.id === d.id ? { ...x, title: e.target.value } : x)) })
              }
              className="h-11 w-full rounded-[var(--radius-md)] border border-[color:var(--color-border-default)] bg-[color:var(--color-bg-surface)] px-3 text-sm outline-none"
            />
            {file ? (
              <>
                <FileRow
                  file={file}
                  error={errors[d.id] || undefined}
                  onFile={(f) => pick(d.id, f)}
                  onRemove={() => setRemoving({ id: d.id, title: d.title || "this document" })}
                />
                <StatusNote file={file} />
              </>
            ) : (
              <Dropzone onFile={(f) => pick(d.id, f)} error={errors[d.id] || undefined} />
            )}
          </DocCard>
        );
      })}

      <button
        type="button"
        onClick={() => onChange({ otherDocuments: [...value.otherDocuments, { id: uid(), title: "" }] })}
        className={`${textBtn} self-start`}
      >
        + Add another document
      </button>

      <div className="rounded-[var(--radius-md)] bg-[#e3f2ff] px-4 py-3 text-xs leading-4 font-semibold text-[#1d5fbf]">
        You can publish while your documents are under review.
      </div>

      {removing ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4" onClick={() => setRemoving(null)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="remove-title"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[360px] rounded-xl bg-white p-5 shadow-xl sm:p-6"
          >
            <div id="remove-title" className="text-base leading-6 font-bold text-[color:var(--color-text-primary)]">
              Remove {removing.title}?
            </div>
            <p className={`mt-1 text-xs leading-4 ${gray}`}>You&rsquo;ll need to upload it again before submitting.</p>
            <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-end">
              <button
                type="button"
                onClick={() => setRemoving(null)}
                className="h-9 rounded-[var(--radius-md)] border border-[color:var(--color-primary)] px-4 text-xs font-bold text-[color:var(--color-primary)]"
              >
                Cancel
              </button>
              <button
                type="button"
                autoFocus
                onClick={confirmRemove}
                className="h-9 rounded-[var(--radius-md)] bg-[color:var(--color-primary)] px-4 text-xs font-bold text-white"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}