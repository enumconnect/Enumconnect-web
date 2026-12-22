"use client";

import { useState } from "react";
import { AreaField, Note, SelectField, boxCls } from "@/features/projects/components/FieldBits";

export type QuestionType = "number" | "short" | "long" | "single" | "multiple" | "date";

export type Question = {
  id: string;
  text: string;
  type: QuestionType;
  required: boolean;
  options: string[];
};

export type QuestionSection = { id: string; title: string; questions: Question[] };

export type QuestionnaireValue = {
  questionMode: "" | "build" | "upload";
  consent: string;
  sections: QuestionSection[];
  questionnaireFile: string;
};

const TYPE_LABELS: Record<QuestionType, string> = {
  number: "Number",
  short: "Short text",
  long: "Long text",
  single: "Single choice",
  multiple: "Multiple choice",
  date: "Date",
};
const TYPE_OPTIONS = Object.values(TYPE_LABELS);

export const isChoice = (t: QuestionType) => t === "single" || t === "multiple";

let counter = 0;
const uid = (prefix: string) => `${prefix}${++counter}-${Math.random().toString(36).slice(2, 6)}`;

export const newSection = (n: number): QuestionSection => ({ id: uid("s"), title: `Section ${n}`, questions: [] });
const newQuestion = (): Question => ({ id: uid("q"), text: "", type: "short", required: false, options: [] });

const MAX_BYTES = 10 * 1024 * 1024;
const gray = "text-[color:var(--color-text-secondary)]";
const chip = "rounded-md px-2 py-0.5 text-[11px] leading-4 font-semibold";
const textBtn = "text-xs leading-4 font-bold text-[color:var(--color-text-link)]";
const outlineSm =
  "h-8 rounded-[var(--radius-md)] border border-[color:var(--color-primary)] px-4 text-xs font-bold text-[color:var(--color-primary)]";

const cardCls = (on: boolean, bad: boolean) =>
  `flex flex-col gap-2 rounded-xl border p-4 ${
    bad
      ? "border-2 border-[color:var(--color-border-error)]"
      : on
        ? "border-[color:var(--color-primary)] bg-[color:var(--color-bg-selected)]"
        : "border-[color:var(--color-border-default)] bg-[color:var(--color-bg-surface)]"
  }`;

export function QuestionnaireStep({
  value,
  onChange,
  err,
}: {
  value: QuestionnaireValue;
  onChange: (patch: Partial<QuestionnaireValue>) => void;
  err: (field: string) => string | undefined;
}) {
  const [editing, setEditing] = useState<string | null>(null);
  const [fileError, setFileError] = useState("");
  const { sections, questionMode } = value;

  const setSections = (next: QuestionSection[]) => onChange({ sections: next });
  const mapQuestions = (fn: (qs: Question[]) => Question[]) =>
    setSections(sections.map((s) => ({ ...s, questions: fn(s.questions) })));
  const update = (id: string, patch: Partial<Question>) =>
    mapQuestions((qs) => qs.map((q) => (q.id === id ? { ...q, ...patch } : q)));
  const remove = (id: string) => {
    mapQuestions((qs) => qs.filter((q) => q.id !== id));
    setEditing(null);
  };
  const duplicate = (id: string) =>
    mapQuestions((qs) => {
      const i = qs.findIndex((q) => q.id === id);
      if (i < 0) return qs;
      const copy = { ...qs[i], id: uid("q"), options: [...qs[i].options] };
      return [...qs.slice(0, i + 1), copy, ...qs.slice(i + 1)];
    });
  const changeType = (q: Question, label: string) => {
    const type = (Object.keys(TYPE_LABELS) as QuestionType[]).find((t) => TYPE_LABELS[t] === label);
    if (!type) return;
    update(q.id, { type, options: isChoice(type) && q.options.length === 0 ? ["", ""] : q.options });
  };
  const addQuestion = () => {
    const q = newQuestion();
    setSections(sections.map((s, i) => (i === sections.length - 1 ? { ...s, questions: [...s.questions, q] } : s)));
    setEditing(q.id);
  };
  const addSection = () => setSections([...sections, newSection(sections.length + 1)]);

  function pick(file: File | undefined) {
    if (!file) return;
    if (!/\.(pdf|docx)$/i.test(file.name)) {
      setFileError("Upload a supported file format.");
      onChange({ questionMode: "upload", questionnaireFile: "" });
      return;
    }
    if (file.size > MAX_BYTES) {
      setFileError("That file is larger than 10 MB.");
      onChange({ questionMode: "upload", questionnaireFile: "" });
      return;
    }
    setFileError("");
    onChange({ questionMode: "upload", questionnaireFile: file.name });
  }

  const qCount = sections.reduce((n, s) => n + s.questions.length, 0);
  const modeBad = !!err("mode");
  const sectionStarts = sections.map((_, sectionIndex) =>
    sections.slice(0, sectionIndex).reduce((total, section) => total + section.questions.length, 0),
  );

  return (
    <div className="mt-6 flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <div role="radiogroup" aria-label="How to add questions" className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className={cardCls(questionMode === "build", modeBad)}>
            <label className="flex cursor-pointer items-center gap-2 text-xs leading-4 font-bold text-[color:var(--color-text-primary)]">
              <input
                type="radio"
                name="questionMode"
                checked={questionMode === "build"}
                onChange={() => onChange({ questionMode: "build" })}
                className="size-4 accent-[color:var(--color-primary)]"
              />
              Build From Scratch
            </label>
            <p className={`text-[11px] leading-4 ${gray}`}>Create your research questions directly on EnumConnect.</p>
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => onChange({ questionMode: "build" })} className={outlineSm}>
                {questionMode === "build" && qCount > 0 ? "Edit questionnaire" : "Create questionnaire"}
              </button>
              {questionMode === "build" && qCount > 0 ? (
                <span className={`text-[11px] leading-4 ${gray}`}>
                  {qCount} question{qCount === 1 ? "" : "s"} added
                </span>
              ) : null}
            </div>
          </div>

          <div className={cardCls(questionMode === "upload", modeBad)}>
            <label className="flex cursor-pointer items-center gap-2 text-xs leading-4 font-bold text-[color:var(--color-text-primary)]">
              <input
                type="radio"
                name="questionMode"
                checked={questionMode === "upload"}
                onChange={() => onChange({ questionMode: "upload" })}
                className="size-4 accent-[color:var(--color-primary)]"
              />
              Upload a File
            </label>
            <p className={`text-[11px] leading-4 ${gray}`}>Upload an existing questionnaire.</p>
            {questionMode === "upload" && value.questionnaireFile ? (
              <div className="flex items-center justify-between gap-3 rounded-[var(--radius-md)] bg-white px-3 py-3">
                <span className="min-w-0 truncate text-xs leading-4 font-bold text-[color:var(--color-text-primary)]">{value.questionnaireFile}</span>
                <label className={`cursor-pointer ${textBtn}`}>
                  Replace
                  <input type="file" accept=".pdf,.docx" className="sr-only" onChange={(e) => pick(e.target.files?.[0])} />
                </label>
              </div>
            ) : (
              <label
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  pick(e.dataTransfer.files?.[0]);
                }}
                className={`flex cursor-pointer flex-col items-center gap-1 rounded-[var(--radius-md)] border border-dashed px-4 py-5 text-center ${
                  fileError ? "border-[color:var(--color-border-error)]" : "border-[color:var(--color-border-default)]"
                }`}
              >
                <span className={textBtn}>Drag and drop files here or browse</span>
                <span className={`text-[11px] leading-4 ${gray}`}>Supported formats: PDF or DOCX (max 10MB).</span>
                <input type="file" accept=".pdf,.docx" className="sr-only" onChange={(e) => pick(e.target.files?.[0])} />
              </label>
            )}
            <Note error={fileError || undefined} />
          </div>
        </div>
        <Note error={err("mode") ?? err("file")} />
      </div>

      {questionMode === "build" ? (
        <div className="flex flex-col gap-4">
          {sections.map((s, sectionIndex) => {
            const start = sectionStarts[sectionIndex];
            return (
              <section key={s.id} className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-4">
                  <input
                    aria-label="Section title"
                    value={s.title}
                    onChange={(e) =>
                      setSections(sections.map((x) => (x.id === s.id ? { ...x, title: e.target.value } : x)))
                    }
                    className="min-w-0 flex-1 bg-transparent text-sm leading-5 font-bold text-[color:var(--color-text-primary)] outline-none"
                  />
                  <span className={`shrink-0 text-xs leading-4 ${gray}`}>
                    {s.questions.length} question{s.questions.length === 1 ? "" : "s"}
                  </span>
                </div>
                <ol className="flex flex-col gap-2">
                  {s.questions.map((q, i) => {
                    const open = editing === q.id;
                    return (
                      <li key={q.id}>
                        {open ? (
                          <div className="flex flex-col gap-4 rounded-[var(--radius-md)] border border-[color:var(--color-primary)] p-4">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-[minmax(0,1fr)_200px]">
                              <label className="flex flex-col gap-2">
                                <span className="text-xs leading-4 font-bold text-[color:var(--color-text-primary)]">
                                  Question {start + i + 1}
                                </span>
                                <input
                                  value={q.text}
                                  onChange={(e) => update(q.id, { text: e.target.value })}
                                  placeholder="Type your question"
                                  className={`${boxCls(false)} h-11`}
                                />
                              </label>
                              <SelectField
                                label="Answer type"
                                value={TYPE_LABELS[q.type]}
                                onChange={(v) => changeType(q, v)}
                                options={TYPE_OPTIONS}
                                placeholder="Answer type"
                              />
                            </div>
                            {isChoice(q.type) ? (
                              <div className="flex flex-col gap-2">
                                <span className="text-xs leading-4 font-bold text-[color:var(--color-text-primary)]">Options</span>
                                {q.options.map((o, oi) => (
                                  <div key={oi} className="flex items-center gap-2">
                                    <input
                                      aria-label={`Option ${oi + 1}`}
                                      value={o}
                                      placeholder={`Option ${oi + 1}`}
                                      onChange={(e) =>
                                        update(q.id, { options: q.options.map((x, xi) => (xi === oi ? e.target.value : x)) })
                                      }
                                      className={`${boxCls(false)} h-11`}
                                    />
                                    <button
                                      type="button"
                                      aria-label={`Remove option ${oi + 1}`}
                                      onClick={() => update(q.id, { options: q.options.filter((_, xi) => xi !== oi) })}
                                      className={`shrink-0 px-2 text-lg leading-none ${gray}`}
                                    >
                                      ×
                                    </button>
                                  </div>
                                ))}
                                <button type="button" onClick={() => update(q.id, { options: [...q.options, ""] })} className={`${textBtn} self-start`}>
                                  + Add option
                                </button>
                              </div>
                            ) : null}
                            <div className="flex items-center justify-between">
                              <label className="flex items-center gap-2 text-xs leading-4 font-semibold text-[color:var(--color-text-body)]">
                                <button
                                  type="button"
                                  role="switch"
                                  aria-checked={q.required}
                                  onClick={() => update(q.id, { required: !q.required })}
                                  className={`relative h-5 w-9 rounded-full ${
                                    q.required ? "bg-[color:var(--color-primary)]" : "bg-[color:var(--color-border-default)]"
                                  }`}
                                >
                                  <span className={`absolute top-0.5 size-4 rounded-full bg-white ${q.required ? "left-[18px]" : "left-0.5"}`} />
                                </button>
                                Required
                              </label>
                              <div className="flex items-center gap-4">
                                <button type="button" onClick={() => duplicate(q.id)} className={textBtn}>
                                  Duplicate
                                </button>
                                <button type="button" onClick={() => remove(q.id)} className="text-xs leading-4 font-bold text-[color:var(--color-border-error)]">
                                  Delete
                                </button>
                                <button type="button" onClick={() => setEditing(null)} className={outlineSm}>
                                  Done
                                </button>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="flex items-center gap-3 rounded-[var(--radius-md)] border border-[color:var(--color-border)] px-3 py-3">
                            <span className={`w-5 text-xs font-semibold ${gray}`}>{start + i + 1}.</span>
                            <span className="min-w-0 flex-1 truncate text-sm leading-5 text-[color:var(--color-text-primary)]">
                              {q.text || <span className={gray}>Untitled question</span>}
                            </span>
                            <span className={`${chip} bg-[color:var(--color-bg-subtle)] ${gray}`}>{TYPE_LABELS[q.type]}</span>
                            {q.required ? (
                              <span className={`${chip} bg-[color:var(--color-banner-bg)] text-[color:var(--color-banner-text)]`}>Required</span>
                            ) : null}
                            <button type="button" onClick={() => setEditing(q.id)} className={textBtn}>
                              Edit
                            </button>
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </section>
            );
          })}
          <div className="flex items-center gap-4">
            <button type="button" onClick={addQuestion} className={outlineSm}>
              + Add question
            </button>
            <button type="button" onClick={addSection} className={textBtn}>
              + Add section
            </button>
          </div>
          <div className="flex flex-col gap-1">
            <Note error={err("questions")} />
            <Note error={err("questionText")} />
            <Note error={err("options")} />
          </div>
        </div>
      ) : null}

      <section className="flex flex-col gap-4">
        <div className="text-sm leading-5 font-bold text-[color:var(--color-text-primary)]">Consent Statement</div>
        <AreaField
          label="Participant Consent"
          placeholder="e.g., Hello, we are conducting a study on household health in Lagos. Your participation is voluntary, and all responses will remain confidential. Do you agree to take part?"
          maxLength={600}
          value={value.consent}
          onChange={(e) => onChange({ consent: e.target.value })}
          hint="Write the statement enumerators will read to request participant consent."
          error={err("consent")}
        />
      </section>

      <div className="rounded-[var(--radius-md)] bg-[#e3f2ff] px-4 py-3 text-xs leading-4 font-semibold text-[#1d5fbf]">
        Submission time and GPS location are recorded automatically.
      </div>
    </div>
  );
}