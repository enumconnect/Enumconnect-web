"use client";

import { useState } from "react";
import { Msg, SelectBox, TextArea, grayText, labelCls } from "@/features/projects/components/WizardParts";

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
  questionMode: "build" | "upload";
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

export const DEFAULT_CONSENT =
  "My name is ____. I am collecting information for a study by ____. Taking part is your choice, and you can stop at any time.";

const chip = "rounded-md px-2 py-0.5 text-[11px] leading-4 font-semibold";
const textBtn = "text-xs leading-4 font-bold text-[color:var(--color-text-link)]";
const input =
  "h-11 w-full rounded-[var(--radius-md)] border border-[color:var(--color-border-default)] bg-[color:var(--color-bg-surface)] px-3 text-base outline-none focus:border-[color:var(--color-border-focus)] focus:ring-1 focus:ring-[color:var(--color-border-focus)]";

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
  const [editConsent, setEditConsent] = useState(false);
  const { sections } = value;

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

  return (
    <div className="mt-6 flex flex-col gap-6">
      <p className={`text-sm leading-5 ${grayText}`}>
        Add the questions enumerators will ask. Build them here, or upload your approved questionnaire and our team will set it up for you.
      </p>

      <div role="radiogroup" aria-label="How to add questions" className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {[
          { id: "build" as const, title: "Build it here", badge: "Recommended", note: "Enumerators fill it out on their phone. Answers come to you in one place, ready to review." },
          { id: "upload" as const, title: "Upload a file", badge: "", note: "PDF or Word. Our team turns it into a form within 1 working day." },
        ].map((m) => {
          const on = value.questionMode === m.id;
          return (
            <label
              key={m.id}
              className={`flex cursor-pointer gap-2 rounded-[var(--radius-md)] border p-3 ${
                on
                  ? "border-[color:var(--color-primary)] bg-[color:var(--color-bg-selected)]"
                  : "border-[color:var(--color-border-default)] bg-[color:var(--color-bg-surface)]"
              }`}
            >
              <input
                type="radio"
                name="questionMode"
                checked={on}
                onChange={() => onChange({ questionMode: m.id })}
                className="mt-0.5 size-4 accent-[color:var(--color-primary)]"
              />
              <span className="flex flex-col">
                <span className="flex items-center gap-2 text-sm leading-5 font-bold text-[color:var(--color-text-primary)]">
                  {m.title}
                  {m.badge ? (
                    <span className={`${chip} bg-[color:var(--color-banner-bg)] text-[color:var(--color-banner-text)]`}>{m.badge}</span>
                  ) : null}
                </span>
                <span className={`text-xs leading-4 ${grayText}`}>{m.note}</span>
              </span>
            </label>
          );
        })}
      </div>

      {value.questionMode === "upload" ? (
        <div className="flex flex-col gap-2">
          <label className="flex cursor-pointer flex-col items-center gap-1 rounded-[var(--radius-md)] border border-dashed border-[color:var(--color-border-default)] p-8 text-center">
            <span className="text-sm leading-5 font-bold text-[color:var(--color-text-link)]">
              {value.questionnaireFile || "Choose a PDF or Word file"}
            </span>
            <span className={`text-xs leading-4 ${grayText}`}>PDF, DOC or DOCX</span>
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              className="sr-only"
              onChange={(e) => onChange({ questionnaireFile: e.target.files?.[0]?.name ?? "" })}
            />
          </label>
          <Msg error={err("file")} />
        </div>
      ) : (
        <>
          <div className="rounded-[var(--radius-md)] bg-[color:var(--color-bg-subtle)] p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs leading-4 font-bold text-[color:var(--color-text-primary)]">
                Consent statement <span className={`font-normal ${grayText}`}>· shown before question 1</span>
              </span>
              <button type="button" onClick={() => setEditConsent((v) => !v)} className={textBtn}>
                {editConsent ? "Done" : "Edit"}
              </button>
            </div>
            {editConsent ? (
              <div className="mt-3">
                <TextArea
                  label="Consent statement"
                  value={value.consent}
                  onChange={(e) => onChange({ consent: e.target.value })}
                  maxLength={600}
                  hint={`${value.consent.length} / 600`}
                />
              </div>
            ) : (
              <p className={`mt-2 text-xs leading-5 ${grayText}`}>“{value.consent}”</p>
            )}
            <div className="mt-1">
              <Msg error={err("consent")} />
            </div>
          </div>

          {sections.map((s, sectionIndex) => {
            const start = sections
              .slice(0, sectionIndex)
              .reduce((count, section) => count + section.questions.length, 0);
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
                  <span className={`shrink-0 text-xs leading-4 ${grayText}`}>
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
                                <span className={labelCls}>Question {start + i + 1}</span>
                                <input
                                  value={q.text}
                                  onChange={(e) => update(q.id, { text: e.target.value })}
                                  placeholder="Type your question"
                                  className={input}
                                />
                              </label>
                              <SelectBox
                                label="Answer type"
                                value={TYPE_LABELS[q.type]}
                                onChange={(v) => changeType(q, v)}
                                options={TYPE_OPTIONS}
                                placeholder="Answer type"
                              />
                            </div>
                            {isChoice(q.type) ? (
                              <div className="flex flex-col gap-2">
                                <span className={labelCls}>Options</span>
                                {q.options.map((o, oi) => (
                                  <div key={oi} className="flex items-center gap-2">
                                    <input
                                      aria-label={`Option ${oi + 1}`}
                                      value={o}
                                      placeholder={`Option ${oi + 1}`}
                                      onChange={(e) =>
                                        update(q.id, { options: q.options.map((x, xi) => (xi === oi ? e.target.value : x)) })
                                      }
                                      className={input}
                                    />
                                    <button
                                      type="button"
                                      aria-label={`Remove option ${oi + 1}`}
                                      onClick={() => update(q.id, { options: q.options.filter((_, xi) => xi !== oi) })}
                                      className="shrink-0 px-2 text-lg leading-none text-[color:var(--color-text-secondary)]"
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
                            <div className="flex flex-wrap items-center justify-between gap-3">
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
                              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                                <button type="button" onClick={() => duplicate(q.id)} className={textBtn}>
                                  Duplicate
                                </button>
                                <button type="button" onClick={() => remove(q.id)} className="text-xs leading-4 font-bold text-[color:var(--color-border-error)]">
                                  Delete
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setEditing(null)}
                                  className="h-8 rounded-[var(--radius-md)] border border-[color:var(--color-primary)] px-4 text-xs font-bold text-[color:var(--color-primary)]"
                                >
                                  Done
                                </button>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="flex flex-wrap items-center gap-2 rounded-[var(--radius-md)] border border-[color:var(--color-border)] px-3 py-3 sm:gap-3">
                            <span className={`w-5 text-xs font-semibold ${grayText}`}>{start + i + 1}.</span>
                            <span className="min-w-0 flex-1 truncate text-sm leading-5 text-[color:var(--color-text-primary)]">
                              {q.text || <span className={grayText}>Untitled question</span>}
                            </span>
                            <span className={`${chip} bg-[color:var(--color-bg-subtle)] text-[color:var(--color-text-secondary)]`}>
                              {TYPE_LABELS[q.type]}
                            </span>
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

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={addQuestion}
              className="h-8 rounded-[var(--radius-md)] border border-[color:var(--color-primary)] px-4 text-xs font-bold text-[color:var(--color-primary)]"
            >
              + Add question
            </button>
            <button type="button" onClick={addSection} className={textBtn}>
              + Add section
            </button>
          </div>
          <div className="flex flex-col gap-1">
            <Msg error={err("questions")} />
            <Msg error={err("questionText")} />
            <Msg error={err("options")} />
          </div>

          <div className="rounded-[var(--radius-md)] bg-[#e3f2ff] px-4 py-3 text-xs leading-4 font-semibold text-[#1d5fbf]">
            Each response saves its time and GPS location automatically, so you don&apos;t need questions for them.
          </div>
        </>
      )}
    </div>
  );
}