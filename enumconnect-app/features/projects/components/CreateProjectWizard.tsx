"use client";

import Link from "next/link";
import { useState } from "react";
import { TextField } from "@/components/ui/TextField";
import { getNigerianLgas, nigerianStates } from "@/features/auth/lib/nigerianLocations";
import { fieldworkTypes } from "@/features/landing/data/hero";
import {
  CostCard,
  Icon,
  LgaPicker,
  Msg,
  SelectBox,
  Section,
  TextArea,
  boxBad,
  boxBase,
  boxOk,
  card,
  grayText,
  labelCls,
  noteCls,
  redText,
} from "@/features/projects/components/WizardParts";
import {
  DEFAULT_CONSENT,
  QuestionnaireStep,
  isChoice,
  newSection,
  type QuestionSection,
} from "@/features/projects/components/QuestionnaireStep";
import { RequirementsStep } from "@/features/projects/components/RequirementsStep";
import { DocumentsStep, type DocumentFile, type OtherDocument } from "@/features/projects/components/DocumentsStep";
import { ReviewStep } from "@/features/projects/components/ReviewStep";

const STEPS = [
  { title: "Basics", note: "Title, topic and objective", action: "Continue" },
  { title: "Location and people", note: "Where, who and how many", action: "Continue" },
  { title: "Requirements and dates", note: "When, how and who can apply", action: "Next: Questionnaire" },
  { title: "Questionnaire", note: "Build or upload your form", action: "Next: Documents" },
  { title: "Documents", note: "Ethics and site permission", action: "Next: Review and publish" },
  { title: "Review and publish", note: "Check the cost, then publish", action: "Publish project" },
];

type Draft = {
  title: string;
  topic: string;
  objective: string;
  state: string;
  lgas: string[];
  sites: string;
  respondents: string;
  enumerators: number;
    pay: string;
  startDate: string;
  endDate: string;
  method: string;
  languages: string[];
  education: string;
  experience: string;
  otherRequirements: string;
  questionMode: "build" | "upload";
  consent: string;
  sections: QuestionSection[];
    questionnaireFile: string;
  documents: Record<string, DocumentFile | undefined>;
  otherDocuments: OtherDocument[];
};

const EMPTY: Draft = {
  title: "",
  topic: "",
  objective: "",
  state: "",
  lgas: [],
  sites: "",
  respondents: "",
  enumerators: 1,
    pay: "",
  startDate: "",
  endDate: "",
  method: "phone",
  languages: [],
  education: "",
  experience: "",
  otherRequirements: "",
  questionMode: "build",
  consent: DEFAULT_CONSENT,
  sections: [newSection(1)],
    questionnaireFile: "",
  documents: {},
  otherDocuments: [],
};

type Issue = { field: string; message: string; summary: string };

const digits = (v: string) => v.replace(/\D/g, "");
const num = (v: string) => Number(digits(v)) || 0;
const grouped = (v: string) => (v ? Number(v).toLocaleString("en-NG") : "");

function validate(step: number, d: Draft): Issue[] {
  const issues: Issue[] = [];
  const add = (field: string, message: string, summary: string) => issues.push({ field, message, summary });
  if (step === 0) {
    if (!d.title.trim()) add("title", "Add a project title.", "Project title is empty");
    if (!d.topic) add("topic", "Choose a research topic.", "Research topic isn't chosen");
    if (!d.objective.trim()) add("objective", "Say what the fieldwork should find out.", "Objective is empty");
  }
  if (step === 1) {
    if (!d.state) add("state", "Choose a state.", "State isn't chosen");
    if (d.lgas.length === 0) add("lgas", "Add at least one LGA.", "No LGA added");
    if (num(d.respondents) < 1) add("respondents", "Enter how many responses you need.", "Respondents is empty");
    if (num(d.pay) < 1) add("pay", "Enter what each enumerator earns.", "Pay per enumerator is empty");
  }
    if (step === 2) {
    if (!d.startDate) add("startDate", "Choose a start date.", "Start date isn't chosen");
    if (!d.endDate) add("endDate", "Choose an end date.", "End date isn't chosen");
    else if (d.startDate && d.endDate < d.startDate)
      add("endDate", "End date can't be before the start date.", "End date is before the start date");
    if (d.languages.length === 0) add("languages", "Choose at least one language.", "No language chosen");
  }
  if (step === 3) {
    if (d.questionMode === "upload") {
      if (!d.questionnaireFile) add("file", "Choose a PDF or Word file.", "No file chosen");
    } else {
      const qs = d.sections.flatMap((x) => x.questions);
      if (qs.length === 0) add("questions", "Add at least one question.", "No questions added");
      else {
        if (qs.some((q) => !q.text.trim())) add("questionText", "Every question needs some text.", "A question is empty");
        if (qs.some((q) => isChoice(q.type) && q.options.filter((o) => o.trim()).length < 2))
          add("options", "Choice questions need at least two options.", "A choice question has fewer than two options");
      }
      if (!d.consent.trim()) add("consent", "Add a consent statement.", "Consent statement is empty");
    }
  }
  return issues;
}

export function CreateProjectWizard() {
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<Draft>(EMPTY);
  const [done, setDone] = useState<number[]>([]);
    const [attempted, setAttempted] = useState(false);
  const [notice, setNotice] = useState("");

  const set = <K extends keyof Draft>(key: K, value: Draft[K]) => setDraft((d) => ({ ...d, [key]: value }));
  const issues = attempted ? validate(step, draft) : [];
  const err = (field: string) => issues.find((i) => i.field === field)?.message;

  function go(to: number) {
    setStep(to);
    setAttempted(false);
        setNotice("");
    window.scrollTo({ top: 0 });
  }

    function publish() {
    for (let i = 0; i < 4; i++) {
      if (validate(i, draft).length > 0) {
        go(i);
        setAttempted(true);
        return;
      }
    }
    // API integration: submit the validated project, questionnaire, and
    // uploaded documents to the project creation endpoint here.
    setDone((d) => (d.includes(step) ? d : [...d, step]));
    setNotice("All checks passed. Publishing will work once the backend is connected.");
  }

  function next() {
    if (step === STEPS.length - 1) {
      publish();
      return;
    }
    if (validate(step, draft).length > 0) {
      setAttempted(true);
      return;
    }
    setDone((d) => (d.includes(step) ? d : [...d, step]));
    if (step < STEPS.length - 1) go(step + 1);
  }

  const lgaOptions = draft.state ? getNigerianLgas(draft.state).filter((l) => !draft.lgas.includes(l)) : [];
  const pay = num(draft.pay);
  const respondents = num(draft.respondents);
  const perEnumerator = respondents > 0 ? Math.round(respondents / draft.enumerators) : 0;
  const outline =
    "inline-flex h-12 items-center justify-center rounded-[var(--radius-md)] border border-[color:var(--color-primary)] px-5 text-base leading-5 font-bold text-[color:var(--color-primary)]";
  const stepper =
    "grid size-6 place-items-center rounded-full border border-[color:var(--color-primary)] text-[color:var(--color-primary)] disabled:opacity-40";

  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 pt-6 pb-12 sm:px-6 sm:pt-8 sm:pb-16">
      <Link href="/researcher/dashboard" className="inline-flex items-center gap-1 text-xs leading-4 font-bold text-[color:var(--color-text-link)]">
        <Icon size={14}>
          <path d="M16 10H4M8 5l-4 5 4 5" />
        </Icon>
        Back to dashboard
      </Link>
      <div role="heading" aria-level={1} className="mt-2 text-[clamp(26px,6vw,32px)] leading-tight font-extrabold text-[color:var(--color-text-link)]">
        Create a project
      </div>
      <p className={`mt-1 text-sm leading-5 ${grayText}`}>Six steps. Your draft saves as you go, and nothing is public until you publish.</p>

      <div className="mt-6 grid min-w-0 grid-cols-1 items-start gap-5 lg:mt-8 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-6 xl:grid-cols-[320px_minmax(0,1fr)]">
        <aside className="flex flex-col gap-6">
          <nav aria-label="Project steps" className={`${card} p-2`}>
            <ol className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-col">
              {STEPS.map((s, i) => {
                const isDone = done.includes(i) && i !== step;
                const active = i === step;
                return (
                  <li key={s.title}>
                    <button
                      type="button"
                      disabled={!isDone && !active}
                      aria-current={active ? "step" : undefined}
                      onClick={() => go(i)}
                      className={`flex h-full w-full items-start gap-2 rounded-lg px-2 py-2 text-left disabled:cursor-default sm:items-center sm:gap-3 sm:px-3 sm:py-3 ${
                        active ? "bg-[color:var(--color-bg-selected)]" : ""
                      }`}
                    >
                      <span
                        className={`grid size-6 shrink-0 place-items-center rounded-full text-xs font-bold ${
                          isDone
                            ? "bg-[color:var(--color-control-trust)] text-white"
                            : active
                              ? "bg-[color:var(--color-primary)] text-white"
                              : `border border-[color:var(--color-border-default)] ${grayText}`
                        }`}
                      >
                        {isDone ? (
                          <Icon size={14}>
                            <path d="M4.5 10.5l3.5 3.5 7.5-8" />
                          </Icon>
                        ) : (
                          i + 1
                        )}
                      </span>
                      <span className="flex min-w-0 flex-col">
                        <span className="text-xs leading-4 font-bold text-[color:var(--color-text-primary)] sm:text-sm sm:leading-5">{s.title}</span>
                        <span className={`hidden text-xs leading-4 sm:block ${isDone ? "font-semibold text-[color:var(--color-banner-text)]" : grayText}`}>
                          {isDone ? "Done" : s.note}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </nav>
          <CostCard enumerators={draft.enumerators} pay={pay} />
        </aside>

        <main className={`${card} min-w-0 p-4 sm:p-6 lg:p-10`}>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
            <div>
              <p className="text-xs leading-4 font-semibold text-[color:var(--color-control-trust)]">
                Step {step + 1} of {STEPS.length}
              </p>
              <div role="heading" aria-level={2} className="mt-1 text-xl leading-7 font-extrabold text-[color:var(--color-text-link)]">
                {STEPS[step].title}
              </div>
            </div>
            <div className="mt-1 h-1.5 w-full rounded-full bg-[color:var(--color-tab-track)] sm:mt-2 sm:w-[200px]">
              <div className="h-full rounded-full bg-[color:var(--color-control-trust)]" style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
            </div>
          </div>

          {issues.length > 0 ? (
            <div role="alert" className={`mt-6 rounded-[var(--radius-md)] bg-[#fdecec] px-4 py-3 text-xs leading-4 ${redText}`}>
              <p className="font-bold">
                {issues.length} thing{issues.length === 1 ? " needs" : "s need"} fixing before you continue
              </p>
              <ul className="mt-1 list-disc pl-4">
                {issues.map((i) => (
                  <li key={i.field}>{i.summary}</li>
                ))}
              </ul>
            </div>
          ) : null}

          {step === 0 ? (
            <>
              <p className={`mt-6 text-sm leading-5 ${grayText}`}>Enumerators see this first. Say plainly what the project is about.</p>
              <div className="mt-6 flex flex-col gap-6">
                <TextField
                  label="Project title"
                  name="title"
                  placeholder="e.g. Household water use survey"
                  maxLength={80}
                  value={draft.title}
                  onChange={(e) => set("title", e.target.value)}
                  error={err("title")}
                  hint={`${draft.title.length} / 80`}
                />
                <SelectBox label="Research topic" value={draft.topic} onChange={(v) => set("topic", v)} options={fieldworkTypes} placeholder="Choose a topic" error={err("topic")} />
                <TextArea
                  label="Objective"
                  value={draft.objective}
                  onChange={(e) => set("objective", e.target.value)}
                  maxLength={500}
                  error={err("objective")}
                  hint={`${draft.objective.length} / 500 · What should the fieldwork find out?`}
                />
              </div>
            </>
          ) : step === 2 ? (
            <RequirementsStep value={draft} onChange={(patch) => setDraft((d) => ({ ...d, ...patch }))} err={err} />
          ) : step === 4 ? (
            <DocumentsStep value={draft} onChange={(patch) => setDraft((d) => ({ ...d, ...patch }))} onEdit={go} />
          ) : step === 5 ? (
            <ReviewStep value={draft} onEdit={go} />
          ) : step === 3 ? (
            <QuestionnaireStep value={draft} onChange={(patch) => setDraft((d) => ({ ...d, ...patch }))} err={err} />
          ) : step === 1 ? (
            <div className="mt-8 flex flex-col gap-8">
              <Section title="Where" note="Enumerators near these areas are shown your project first.">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <SelectBox
                    label="State"
                    value={draft.state}
                    onChange={(v) => setDraft((d) => ({ ...d, state: v, lgas: [] }))}
                    options={nigerianStates}
                    placeholder="Select state"
                    error={err("state")}
                  />
                  <LgaPicker
                    lgas={draft.lgas}
                    options={lgaOptions}
                    disabled={!draft.state}
                    onAdd={(l) => set("lgas", [...draft.lgas, l])}
                    onRemove={(l) => set("lgas", draft.lgas.filter((x) => x !== l))}
                    error={err("lgas")}
                  />
                </div>
                <TextField
                  label="Sites or communities (optional)"
                  name="sites"
                  placeholder="e.g. Gyadi-Gyadi, Hotoro North"
                  value={draft.sites}
                  onChange={(e) => set("sites", e.target.value)}
                />
              </Section>
              <Section title="People" note="How many responses you need and how many enumerators should collect them.">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-2">
                    <span className={labelCls}>Respondents</span>
                    <span className={`${boxBase}flex h-11 items-center px-3 ${err("respondents") ? boxBad : boxOk}`}>
                      <input
                        inputMode="numeric"
                        value={grouped(digits(draft.respondents))}
                        onChange={(e) => set("respondents", digits(e.target.value))}
                        aria-invalid={err("respondents") ? true : undefined}
                        className="h-full min-w-0 flex-1 bg-transparent outline-none"
                      />
                      <span className={`text-xs ${grayText}`}>households</span>
                    </span>
                    <Msg error={err("respondents")} />
                  </label>
                  <div className="flex flex-col gap-2">
                    <span className={labelCls}>Enumerators needed</span>
                    <span className={`${boxBase}flex h-11 items-center justify-between px-3 ${boxOk}`}>
                      <button type="button" aria-label="Fewer enumerators" disabled={draft.enumerators <= 1} onClick={() => set("enumerators", draft.enumerators - 1)} className={stepper}>
                        <Icon size={14}>
                          <path d="M4 10h12" />
                        </Icon>
                      </button>
                      <span aria-live="polite">{draft.enumerators}</span>
                      <button type="button" aria-label="More enumerators" onClick={() => set("enumerators", draft.enumerators + 1)} className={stepper}>
                        <Icon size={14}>
                          <path d="M4 10h12M10 4v12" />
                        </Icon>
                      </button>
                    </span>
                    {perEnumerator > 0 ? <span className={`${noteCls} ${grayText}`}>About {perEnumerator.toLocaleString("en-NG")} households each.</span> : null}
                  </div>
                </div>
              </Section>
              <Section title="Pay" note="You set what each enumerator earns for the whole project.">
                <label className="flex flex-col gap-2">
                  <span className={labelCls}>Pay per enumerator</span>
                  <span className={`${boxBase}flex h-11 items-center gap-2 px-3 ${err("pay") ? boxBad : boxOk}`}>
                    <span className={grayText}>₦</span>
                    <input
                      inputMode="numeric"
                      value={grouped(digits(draft.pay))}
                      onChange={(e) => set("pay", digits(e.target.value))}
                      aria-invalid={err("pay") ? true : undefined}
                      className="h-full min-w-0 flex-1 bg-transparent outline-none"
                    />
                  </span>
                  <Msg error={err("pay")} hint="Paid to each enumerator after you approve their work. The 10% service fee is added on top, not taken from their pay." />
                </label>
              </Section>
            </div>
          ) : (
            <div className={`mt-8 rounded-[var(--radius-md)] border border-dashed border-[color:var(--color-border-default)] p-8 text-sm ${grayText}`}>
              <p className="font-bold text-[color:var(--color-text-primary)]">{STEPS[step].title}</p>
              <p className="mt-1">{STEPS[step].note}. This step is built next.</p>
            </div>
          )}

          {notice ? (
            <div role="status" className="mt-6 rounded-[var(--radius-md)] bg-[color:var(--color-banner-bg)] px-4 py-3 text-xs leading-4 font-bold text-[color:var(--color-banner-text)]">
              {notice}
            </div>
          ) : null}
          <div className="mt-8 flex flex-col gap-3 border-t border-[color:var(--color-border)] pt-5 sm:mt-10 sm:flex-row sm:items-center sm:justify-between sm:pt-6">
            {step === 0 ? (
              <Link href="/researcher/dashboard" className={`${outline} w-full sm:w-auto`}>
                Cancel
              </Link>
            ) : (
              <button type="button" onClick={() => go(step - 1)} className={`${outline} w-full sm:w-auto`}>
                Back
              </button>
            )}
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-6">
              <button
                type="button"
                onClick={() => setNotice("Draft saving will be available when the backend is connected.")}
                className="text-left text-sm leading-5 font-bold text-[color:var(--color-text-link)] sm:text-center"
              >
                Save draft
              </button>
              <button
                type="button"
                onClick={next}
                className="inline-flex h-12 w-full items-center justify-center rounded-[var(--radius-md)] bg-[color:var(--color-primary)] px-4 text-sm leading-5 font-bold text-[color:var(--color-text-on-action)] sm:w-auto sm:px-5 sm:text-base"
              >
                {STEPS[step].action}
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}