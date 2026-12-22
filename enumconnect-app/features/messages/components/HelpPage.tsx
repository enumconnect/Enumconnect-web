"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDownIcon, PlusIcon, SearchIcon } from "@/components/ui/Icons";
import { grayText } from "@/features/projects/components/WizardParts";
import { routes } from "@/features/dashboard/lib/routes";

// ─── FAQ data ──────────────────────────────────────────────────────────────────

const FAQS = [
  {
    id: "verified",
    question: "How are enumerators verified?",
    answer:
      "We review their identity, academic qualifications and training before approving their profiles.",
  },
  { id: "paid",     question: "When do enumerators get paid?",        answer: null },
  { id: "fee",      question: "What does the EnumConnect fee cover?",  answer: null },
  { id: "disagree", question: "What if I disagree with an enumerator?", answer: null },
  { id: "team",     question: "Can I work with the same team again?",   answer: null },
  { id: "ethics",   question: "Who handles ethics approval?",           answer: null },
];

const PROJECT_OPTIONS = [
  "Household water use survey",
  "Clinic exit interviews",
  "Market prices study",
];

const HELP_TOPICS = [
  "A payment",
  "A project",
  "An enumerator",
  "Data or responses",
  "My account",
  "Something else",
];

// ─── Accordion item ────────────────────────────────────────────────────────────

function FaqItem({ question, answer }: { question: string; answer: string | null }) {
  const [open, setOpen] = useState(answer !== null && question.includes("verified"));

  return (
    <div className="border-t border-[color:var(--color-border)]">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-4 py-4 text-left"
        aria-expanded={open}
      >
        <span className="text-[14px] font-semibold text-[color:var(--color-text-primary)]">
          {question}
        </span>
        {open ? (
          <span className="shrink-0 text-[20px] font-light leading-none text-[color:var(--color-primary)]">
            −
          </span>
        ) : (
          <span className="shrink-0 text-[color:var(--color-primary)]">
            <PlusIcon size={18} />
          </span>
        )}
      </button>
      {open && answer && (
        <p className={`pb-4 text-[14px] leading-6 ${grayText}`}>{answer}</p>
      )}
    </div>
  );
}

// ─── Root HelpPage ─────────────────────────────────────────────────────────────

export function HelpPage() {
  const [search, setSearch]   = useState("");
  const [topic, setTopic]     = useState("A payment");
  const [project, setProject] = useState("Household water use survey");
  const [message, setMessage] = useState("");

  return (
    <div className="mx-auto w-full max-w-[1200px]">
      {/* Title */}
      <h1 className="text-[clamp(26px,4vw,34px)] font-extrabold text-[color:var(--color-text-primary)]">
        Help
      </h1>
      <p className={`mt-1 text-[15px] ${grayText}`}>
        Find answers to common questions or contact our team.
      </p>

      {/* Search */}
      <div className="relative mt-5">
        <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-[color:var(--color-text-placeholder)]">
          <SearchIcon size={16} />
        </span>
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder='Search help, e.g. "refund" or "ratings"'
          className="h-12 w-full rounded-[var(--radius-lg)] border border-[color:var(--color-border-default)] bg-white pl-11 pr-4 text-[14px] text-[color:var(--color-text-primary)] outline-none placeholder:text-[color:var(--color-text-placeholder)] focus:border-[color:var(--color-border-focus)] focus:ring-1 focus:ring-[color:var(--color-border-focus)]"
        />
      </div>

      {/* Two-column layout */}
      <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        {/* Left: FAQ */}
        <section className="overflow-hidden rounded-[var(--radius-lg)] border border-[color:var(--color-border)] bg-[color:var(--color-bg-surface)] px-5">
          <h2 className="py-4 text-[16px] font-extrabold text-[color:var(--color-text-primary)]">
            Common questions
          </h2>
          {FAQS.map((faq) => (
            <FaqItem key={faq.id} question={faq.question} answer={faq.answer} />
          ))}
          <div className="h-4" />
        </section>

        {/* Right: Contact form */}
        <section className="overflow-hidden rounded-[var(--radius-lg)] border border-[color:var(--color-border)] bg-[color:var(--color-bg-surface)] p-5">
          <h2 className="text-[16px] font-extrabold text-[color:var(--color-text-primary)]">
            Contact our team
          </h2>
          <p className={`mt-1 text-[13px] ${grayText}`}>
            We usually reply by email the same day.
          </p>

          <div className="mt-4 flex flex-col gap-4">
            {/* Topic select */}
            <label className="flex flex-col gap-1.5">
              <span className="text-[13px] font-bold text-[color:var(--color-text-primary)]">
                What do you need help with?
              </span>
              <div className="relative">
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="h-11 w-full appearance-none rounded-[var(--radius-md)] border border-[color:var(--color-border-default)] bg-white pl-3 pr-9 text-[14px] text-[color:var(--color-text-primary)] outline-none focus:border-[color:var(--color-primary)]"
                >
                  {HELP_TOPICS.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
                <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-[color:var(--color-text-secondary)]">
                  <ChevronDownIcon size={15} />
                </span>
              </div>
            </label>

            {/* Project select */}
            <label className="flex flex-col gap-1.5">
              <span className="text-[13px] font-bold text-[color:var(--color-text-primary)]">
                Project (optional)
              </span>
              <div className="relative">
                <select
                  value={project}
                  onChange={(e) => setProject(e.target.value)}
                  className="h-11 w-full appearance-none rounded-[var(--radius-md)] border border-[color:var(--color-border-default)] bg-white pl-3 pr-9 text-[14px] text-[color:var(--color-text-primary)] outline-none focus:border-[color:var(--color-primary)]"
                >
                  {PROJECT_OPTIONS.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
                <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-[color:var(--color-text-secondary)]">
                  <ChevronDownIcon size={15} />
                </span>
              </div>
            </label>

            {/* Message textarea */}
            <label className="flex flex-col gap-1.5">
              <span className="text-[13px] font-bold text-[color:var(--color-text-primary)]">
                Tell us more
              </span>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                placeholder="Describe your issue…"
                className="resize-y rounded-[var(--radius-md)] border border-[color:var(--color-border-default)] bg-white p-3 text-[14px] leading-5 text-[color:var(--color-text-primary)] outline-none placeholder:text-[color:var(--color-text-placeholder)] focus:border-[color:var(--color-primary)] focus:ring-1 focus:ring-[color:var(--color-primary)]"
              />
            </label>

            {/* Attach */}
            <button
              type="button"
              className="self-start text-[13px] font-bold text-[color:var(--color-primary)] hover:underline"
            >
              + Attach a screenshot
            </button>

            {/* Send — no backend, non-navigating */}
            <button
              type="button"
              className="flex h-12 w-full items-center justify-center rounded-[10px] bg-[color:var(--color-primary)] text-[14px] font-bold text-white hover:bg-[#17179b]"
            >
              Send message
            </button>
          </div>

          {/* Report it */}
          <p className={`mt-4 text-[12px] leading-5 ${grayText}`}>
            Something unsafe or someone asking to work outside EnumConnect?
          </p>
          <Link
            href={routes.reportProblem}
            className="mt-1 text-[13px] font-bold text-[#c62828] hover:underline"
          >
            Report it
          </Link>
        </section>
      </div>
    </div>
  );
}
