"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type MouseEvent } from "react";
import { BasicsStep } from "@/features/projects/components/BasicsStep";
import { DocumentsStep } from "@/features/projects/components/DocumentsStep";
import { LocationStep } from "@/features/projects/components/LocationStep";
import { QuestionnaireStep } from "@/features/projects/components/QuestionnaireStep";
import { RequirementsStep } from "@/features/projects/components/RequirementsStep";
import { ReviewStep } from "@/features/projects/components/ReviewStep";
import { formatNaira, projectCost } from "@/features/projects/lib/cost";
import { EMPTY, payAmount, validate, type Draft } from "@/features/projects/lib/draft";
import { PUBLISHED_KEY, summaryFrom } from "@/features/projects/lib/published";

const STEPS = [
  { title: "Basics", note: "Tell us about your research.", heading: "Project Basics", intro: "Tell us what your research is about.", action: "Continue" },
  { title: "Location and people", note: "Choose where and who you need.", heading: "Location and People", intro: "Tell us where your research will take place and who you need.", action: "Continue" },
  { title: "Requirements and dates", note: "Set your criteria and timeline.", heading: "Requirements and Dates", intro: "Set enumerator requirements and project dates.", action: "Continue" },
  { title: "Questionnaire", note: "Add your research questions.", heading: "Research Questionnaire", intro: "Add the questions enumerators will use to collect data.", action: "Continue" },
  { title: "Documents", note: "Upload your research documents.", heading: "Research Documents", intro: "Upload the documents required for your project.", action: "Continue" },
  { title: "Review and publish", note: "Check your project before publishing.", heading: "Review Project", intro: "Check your project details before publishing.", action: "Publish project" },
];

const outlineBtn =
  "inline-flex h-12 items-center rounded-[var(--radius-md)] border border-[color:var(--color-primary)] px-6 text-sm font-bold text-[color:var(--color-primary)]";

export function CreateProjectWizard() {
  const [draft, setDraft] = useState<Draft>(EMPTY);
  const [step, setStep] = useState(0);
  const [done, setDone] = useState<number[]>([]);
  const [attempted, setAttempted] = useState(false);
  const [notice, setNotice] = useState("");
  const [toast, setToast] = useState(false);
  const [saved, setSaved] = useState(() => JSON.stringify(EMPTY));
  const [leaving, setLeaving] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(false), 4000);
    return () => clearTimeout(t);
  }, [toast]);

  const dirty = JSON.stringify(draft) !== saved;

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  useEffect(() => {
    if (!leaving) return;
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLeaving(false);
    };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [leaving]);

  const guard = (e: MouseEvent) => {
    if (dirty) {
      e.preventDefault();
      setLeaving(true);
    }
  };

  function saveDraft() {
    setSaved(JSON.stringify(draft));
    setToast(true);
  }

  const patch = (p: Partial<Draft>) => setDraft((d) => ({ ...d, ...p }));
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
    setDone((d) => (d.includes(step) ? d : [...d, step]));
    setConfirming(true);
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
    go(step + 1);
  }

    function confirmPublish() {
    sessionStorage.setItem(PUBLISHED_KEY, JSON.stringify(summaryFrom(draft)));
    router.push("/researcher/projects/demo/published");
  }

  const cost = projectCost(draft.enumerators, payAmount(draft));
  const hasCost = draft.enumerators > 0 && payAmount(draft) > 0;
  const current = STEPS[step];

  return (
    <div className="mx-auto w-full max-w-[1200px] px-6 pt-8 pb-16">
      <Link href="/researcher/dashboard" onClick={guard} className="text-xs leading-4 font-bold text-[color:var(--color-text-link)]">
        ← Back to dashboard
      </Link>
      <div role="heading" aria-level={1} className="mt-2 text-[clamp(26px,7vw,32px)] leading-tight font-extrabold text-[color:var(--color-text-link)]">
        Create a Project
      </div>
      <p className="mt-1 text-sm leading-5 text-[color:var(--color-text-secondary)]">
        Create your research project and find field professionals.
      </p>

      <div className="mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-8">
        <aside className="flex flex-col gap-4">
          <ol className="flex flex-col gap-1 rounded-xl border border-[color:var(--color-border)] bg-[color:var(--color-bg-surface)] p-3">
            {STEPS.map((s, i) => {
              const isDone = done.includes(i) && i !== step;
              const active = i === step;
              return (
                <li key={s.title}>
                  <button
                    type="button"
                    disabled={!active && !done.includes(i)}
                    aria-current={active ? "step" : undefined}
                    onClick={() => go(i)}
                    className={`flex w-full items-start gap-3 rounded-[var(--radius-md)] px-3 py-3 text-left ${
                      active ? "bg-[color:var(--color-bg-selected)]" : ""
                    }`}
                  >
                    <span
                      className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-full text-xs font-bold ${
                        isDone
                          ? "bg-[color:var(--color-control-trust)] text-white"
                          : active
                            ? "bg-[color:var(--color-primary)] text-white"
                            : "border border-[color:var(--color-border-default)] text-[color:var(--color-text-secondary)]"
                      }`}
                    >
                      {isDone ? "✓" : i + 1}
                    </span>
                    <span>
                      <span className="block text-xs leading-4 font-bold text-[color:var(--color-text-primary)]">{s.title}</span>
                      <span className="block text-[11px] leading-4 text-[color:var(--color-text-secondary)]">{isDone ? "Done" : s.note}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="rounded-xl border border-[color:var(--color-border)] bg-[color:var(--color-bg-surface)] p-4">
            <div className="text-xs leading-4 font-bold text-[color:var(--color-text-primary)]">Estimated Project Cost</div>
            {hasCost ? (
              <div className="mt-3 flex flex-col gap-2 text-xs leading-4">
                {(
                  [
                    ["Enumerator payments", formatNaira(cost.fieldwork)],
                    ["Service fee", formatNaira(cost.fee)],
                    ["Estimated total", formatNaira(cost.total)],
                  ] as const
                ).map(([k, v], i) => (
                  <div key={k} className={`flex justify-between ${i === 2 ? "border-t border-[color:var(--color-border)] pt-2 font-bold" : ""}`}>
                    <span className="text-[color:var(--color-text-secondary)]">{k}</span>
                    <span className="font-bold text-[color:var(--color-text-primary)]">{v}</span>
                  </div>
                ))}
                <p className="font-semibold text-[color:var(--color-control-trust)]">You pay after you choose your team.</p>
              </div>
            ) : (
              <p className="mt-2 text-xs leading-4 text-[color:var(--color-text-secondary)]">
                Add your team size and pay in step 2 to see the cost.
              </p>
            )}
          </div>
        </aside>

        <main className="min-w-0 rounded-xl border border-[color:var(--color-border)] bg-[color:var(--color-bg-surface)] p-4 sm:p-6 lg:p-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
            <div>
              <div className="text-xs leading-4 font-semibold text-[color:var(--color-control-trust)]">
                Step {step + 1} of {STEPS.length}
              </div>
              <div role="heading" aria-level={2} className="mt-1 text-xl leading-7 font-extrabold text-[color:var(--color-text-link)]">
                {current.heading}
              </div>
            </div>
            <div className="h-1.5 w-full max-w-60 rounded-full bg-[color:var(--color-tab-track)] sm:mt-2">
              <div
                className="h-full rounded-full bg-[color:var(--color-control-trust)]"
                style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
              />
            </div>
          </div>
          {current.intro ? <p className="mt-6 text-sm leading-5 text-[color:var(--color-text-secondary)]">{current.intro}</p> : null}

          {step === 0 ? (
            <BasicsStep value={draft} onChange={patch} err={err} />
          ) : step === 1 ? (
            <LocationStep value={draft} onChange={patch} err={err} />
          ) : step === 2 ? (
            <RequirementsStep value={draft} onChange={patch} err={err} />
          ) : step === 3 ? (
            <QuestionnaireStep value={draft} onChange={patch} err={err} />
          ) : step === 4 ? (
            <DocumentsStep value={draft} onChange={patch} onEdit={go} />
          ) : (
            <ReviewStep value={draft} onEdit={go} />
          )}

          {notice ? (
            <div
              role="status"
              className="mt-6 rounded-[var(--radius-md)] bg-[color:var(--color-banner-bg)] px-4 py-3 text-xs leading-4 font-bold text-[color:var(--color-banner-text)]"
            >
              {notice}
            </div>
          ) : null}

          <div className="mt-8 flex flex-col gap-4 border-t border-[color:var(--color-border)] pt-5 sm:mt-10 sm:flex-row sm:items-center sm:justify-between sm:pt-6">
            {step === 0 ? (
              <Link href="/researcher/dashboard" onClick={guard} className={outlineBtn}>
                Back
              </Link>
            ) : (
              <button type="button" onClick={() => go(step - 1)} className={outlineBtn}>
                Back
              </button>
            )}
            <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-end sm:gap-6">
              <button type="button" onClick={saveDraft} className="text-sm font-bold text-[color:var(--color-text-link)]">
                Save draft
              </button>
              <button
                type="button"
                onClick={next}
                className="inline-flex h-12 items-center justify-center rounded-[var(--radius-md)] bg-[color:var(--color-primary)] px-6 text-sm font-bold text-white"
              >
                {current.action}
              </button>
            </div>
          </div>
        </main>
      </div>

      {leaving ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4" onClick={() => setLeaving(false)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="unsaved-title"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[360px] rounded-xl bg-white p-5 shadow-xl sm:p-6"
          >
            <div id="unsaved-title" className="text-base leading-6 font-bold text-[color:var(--color-text-primary)]">
              You have unsaved changes.
            </div>
            <p className="mt-1 text-xs leading-4 text-[color:var(--color-text-secondary)]">Save your draft before leaving.</p>
            <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-end">
              <button
                type="button"
                onClick={() => router.push("/researcher/dashboard")}
                className="h-9 rounded-[var(--radius-md)] border border-[color:var(--color-primary)] px-4 text-xs font-bold text-[color:var(--color-primary)]"
              >
                Leave without saving
              </button>
              <button
                type="button"
                autoFocus
                onClick={() => {
                  saveDraft();
                  setLeaving(false);
                }}
                className="h-9 rounded-[var(--radius-md)] bg-[color:var(--color-primary)] px-4 text-xs font-bold text-white"
              >
                Save draft
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {confirming ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4" onClick={() => setConfirming(false)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="publish-title"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[380px] rounded-xl bg-white p-5 shadow-xl sm:p-6"
          >
            <div id="publish-title" className="text-base leading-6 font-bold text-[color:var(--color-text-primary)]">
              Publish Your Project?
            </div>
            <p className="mt-1 text-xs leading-4 text-[color:var(--color-text-secondary)]">
              Your project will be visible to eligible enumerators to view and apply.
            </p>
            <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-end">
              <button
                type="button"
                onClick={() => setConfirming(false)}
                className="h-9 rounded-[var(--radius-md)] border border-[color:var(--color-primary)] px-4 text-xs font-bold text-[color:var(--color-primary)]"
              >
                Review Again
              </button>
              <button
                type="button"
                autoFocus
                onClick={confirmPublish}
                className="h-9 rounded-[var(--radius-md)] bg-[color:var(--color-primary)] px-4 text-xs font-bold text-white"
              >
                Publish Project
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {toast ? (
        <div
          role="status"
          className="fixed bottom-6 left-6 z-50 max-w-sm rounded-[var(--radius-md)] border border-[color:var(--color-border)] border-l-4 border-l-[color:var(--color-control-trust)] bg-white px-4 py-3 text-xs leading-4 text-[color:var(--color-text-body)] shadow-lg"
        >
          Your project has been saved as a draft. You can continue editing it whenever you&apos;re ready.
        </div>
      ) : null}
    </div>
  );
}