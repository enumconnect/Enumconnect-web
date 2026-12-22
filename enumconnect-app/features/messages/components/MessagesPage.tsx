"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeftIcon, EnvelopeIcon, SearchIcon } from "@/components/ui/Icons";
import { grayText } from "@/features/projects/components/WizardParts";
import type {
  ConversationSummary,
  ConversationThread,
} from "@/features/messages/types";
import { routes } from "@/features/dashboard/lib/routes";

// ─── Static thread data ────────────────────────────────────────────────────────
// TODO: connect API — replace with real message/conversation fetches.

// Chinedu thread (Screen 3)
export const CHINEDU_THREAD: ConversationThread = {
  id: "chinedu-household-31",
  initials: "CO",
  name: "Chinedu O.",
  subtitle: "Household water use survey · About Household 31",
  statusBadge: { label: "Rejected · Waiting for you", variant: "amber" },
  systemNote: "You rejected Household 31 · Mon 1 Dec",
  messages: [
    {
      id: "m1",
      direction: "sent",
      text: "This visit was recorded in Hotoro South, outside our two LGAs. Was it a mistake with the location?",
      time: "Mon 11:40 am",
    },
    {
      id: "m2",
      direction: "received",
      text: "Sorry, my phone's location was wrong that afternoon. The house is on Kawo road, inside Nassarawa. I can visit again if you want. You can also call me on [Phone hidden].",
      time: "10:42 am",
    },
  ],
  privacyNote:
    "Phone numbers and emails are hidden. Keep conversations here so your payment records and dispute support stay in one place.",
  actions: [
    { type: "accept_approve" },
    { type: "ask_revisit" },
    {
      type: "ask_enumconnect",
      href: routes.askEnumConnect(
        "household-water-use-survey",
        "household-31",
      ),
    },
  ],
};

// Ibrahim thread (Screen 4)
export const IBRAHIM_THREAD: ConversationThread = {
  id: "ibrahim-clinic-exit",
  initials: "IM",
  name: "Ibrahim Musa",
  subtitle: "Applied Tue 18 Nov after your invite",
  statusBadge: { label: "Applicant · Not selected yet", variant: "amber" },
  systemNote: "Ibrahim applied to Clinic exit interviews · Tue 18 Nov",
  messages: [
    {
      id: "m1",
      direction: "sent",
      text: "Hi Ibrahim, thanks for applying. This study interviews patients as they leave the clinic. Have you done that kind of work before?",
      time: "Tue 10:20 am",
    },
    {
      id: "m2",
      direction: "received",
      text: "Yes. I did exit interviews at two clinics in Kano last year for a university project. I'm free 2 to 9 Dec and can be in Zaria from 1 Dec.",
      time: "11:05 am",
    },
  ],
  actions: [
    { type: "view_profile" },
    { type: "shortlist" },
    { type: "select", label: "Select Ibrahim" },
  ],
};

// Conversation list for Screens 3+4
export const CONVERSATIONS_WITH_IBRAHIM: ConversationSummary[] = [
  {
    id: "ibrahim-clinic-exit",
    initials: "IM",
    name: "Ibrahim Musa",
    context: "Applicant · Clinic exit interviews",
    preview: "Yes. I did exit interviews at two clinics…",
    time: "11:05 am",
    status: "applicant_pending",
  },
  {
    id: "chinedu-household-31",
    initials: "CO",
    name: "Chinedu O.",
    context: "Household 31",
    preview: "Sorry, my phone's location was wrong…",
    time: "10:42 am",
    status: "rejected_waiting",
  },
  {
    id: "aisha-household-14",
    initials: "AB",
    name: "Aisha B.",
    context: "Household 14",
    preview: "The respondent was in a hurry, so…",
    time: "Thu",
    status: "active",
  },
  {
    id: "zainab-survey",
    initials: "ZY",
    name: "Zainab Y.",
    context: "Household water use survey",
    preview: "I'll be in Kawo all day tomorrow.",
    time: "Wed",
    status: "active",
  },
  {
    id: "enumconnect-support",
    initials: "EC",
    name: "EnumConnect team",
    context: "Support",
    preview: "Your project is funded. Fieldwork…",
    time: "21 Nov",
    status: "support",
  },
];

// List for Screen 3 (no Ibrahim row)
export const CONVERSATIONS_BASE: ConversationSummary[] = CONVERSATIONS_WITH_IBRAHIM.slice(1);

// ─── Helpers ───────────────────────────────────────────────────────────────────

const chip = "rounded-md px-2 py-0.5 text-[11px] leading-4 font-semibold";

function statusBadgeClass(variant: "amber" | "blue" | "green") {
  if (variant === "amber") return "bg-[#fff3e0] text-[#b45309]";
  if (variant === "blue")  return "bg-[#e3f2ff] text-[#1d5fbf]";
  return "bg-[color:var(--color-banner-bg)] text-[color:var(--color-banner-text)]";
}

function avatarBg(status: ConversationSummary["status"]) {
  if (status === "support") return "bg-[color:var(--color-primary)]";
  return "bg-[color:var(--color-control-trust)]";
}

// ─── Conversation list item ────────────────────────────────────────────────────

function ConvRow({
  conv,
  selected,
  onClick,
}: {
  conv: ConversationSummary;
  selected: boolean;
  onClick: () => void;
}) {
  const contextColor =
    conv.status === "support"
      ? "text-[color:var(--color-primary)]"
      : "text-[color:var(--color-primary)]";

  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-start gap-3 px-4 py-3.5 text-left transition-colors hover:bg-[color:var(--color-bg-subtle)] ${
        selected ? "bg-[color:var(--color-bg-selected)]" : ""
      }`}
    >
      <span
        className={`grid size-9 shrink-0 place-items-center rounded-full text-[13px] font-bold text-white ${avatarBg(conv.status)}`}
      >
        {conv.initials}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[14px] font-bold text-[color:var(--color-text-primary)]">
            {conv.name}
          </span>
          <span className={`shrink-0 text-[12px] ${grayText}`}>{conv.time}</span>
        </div>
        <p className={`text-[12px] font-semibold ${contextColor}`}>{conv.context}</p>
        <p className={`mt-0.5 truncate text-[12px] ${grayText}`}>{conv.preview}</p>
      </div>
    </button>
  );
}

// ─── Message bubbles ───────────────────────────────────────────────────────────

function Bubble({ msg }: { msg: { direction: "sent" | "received"; text: string; time: string } }) {
  if (msg.direction === "sent") {
    return (
      <div className="flex justify-end">
        <div className="max-w-[75%]">
          <div className="rounded-[16px] rounded-tr-[4px] bg-[color:var(--color-primary)] px-4 py-3 text-[14px] leading-6 text-white">
            {msg.text}
          </div>
          <p className={`mt-1 text-right text-[11px] ${grayText}`}>{msg.time}</p>
        </div>
      </div>
    );
  }
  return (
    <div className="flex justify-start">
      <div className="max-w-[75%]">
        <div className="rounded-[16px] rounded-tl-[4px] border border-[color:var(--color-border)] bg-white px-4 py-3 text-[14px] leading-6 text-[color:var(--color-text-primary)]">
          {msg.text}
        </div>
        <p className={`mt-1 text-[11px] ${grayText}`}>{msg.time}</p>
      </div>
    </div>
  );
}

// ─── Thread view ───────────────────────────────────────────────────────────────

function ThreadView({
  thread,
  onBack,
}: {
  thread: ConversationThread;
  onBack?: () => void;
}) {
  const [message, setMessage] = useState("");
  const [shortlisted, setShortlisted] = useState(false);

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="flex flex-wrap items-center gap-3 border-b border-[color:var(--color-border)] px-5 py-4">
        {/* Mobile back button */}
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="mr-1 text-[color:var(--color-primary)] lg:hidden"
          >
            <ArrowLeftIcon size={18} />
          </button>
        )}
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[color:var(--color-control-trust)] text-[13px] font-bold text-white">
          {thread.initials}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[15px] font-bold text-[color:var(--color-text-primary)]">
            {thread.name}
          </p>
          <p className={`text-[12px] ${grayText}`}>{thread.subtitle}</p>
        </div>
        {thread.statusBadge && (
          <span className={`${chip} ${statusBadgeClass(thread.statusBadge.variant)}`}>
            {thread.statusBadge.label}
          </span>
        )}
      </div>

      {/* Messages */}
      <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-5 py-5">
        {/* System pill */}
        {thread.systemNote && (
          <div className="flex justify-center">
            <span className="rounded-full bg-[color:var(--color-bg-subtle)] px-4 py-1.5 text-[12px] text-[color:var(--color-text-secondary)]">
              {thread.systemNote}
            </span>
          </div>
        )}

        {thread.messages.map((msg) => (
          <Bubble key={msg.id} msg={msg} />
        ))}

        {/* Privacy note */}
        {thread.privacyNote && (
          <div className="rounded-[10px] bg-[#f1f1ff] px-4 py-3 text-[12px] leading-5 text-[color:var(--color-primary)]">
            {thread.privacyNote}
          </div>
        )}
      </div>

      {/* Action row */}
      {thread.actions.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 border-t border-[color:var(--color-border)] px-5 py-3">
          {thread.actions.map((action, i) => {
            if (action.type === "accept_approve") {
              return (
                <button
                  key={i}
                  type="button"
                  // Not designed as a destination — non-navigating
                  className="inline-flex h-9 items-center rounded-[var(--radius-md)] border border-[color:var(--color-primary)] px-3 text-[13px] font-bold text-[color:var(--color-primary)] hover:bg-[color:var(--color-bg-selected)]"
                >
                  Accept and approve
                </button>
              );
            }
            if (action.type === "ask_revisit") {
              return (
                <button
                  key={i}
                  type="button"
                  // Not designed as a destination — non-navigating
                  className="inline-flex h-9 items-center rounded-[var(--radius-md)] border border-[color:var(--color-primary)] px-3 text-[13px] font-bold text-[color:var(--color-primary)] hover:bg-[color:var(--color-bg-selected)]"
                >
                  Ask for a revisit
                </button>
              );
            }
            if (action.type === "ask_enumconnect") {
              return (
                <Link
                  key={i}
                  href={action.href}
                  className="text-[13px] font-bold text-[color:var(--color-primary)] hover:underline"
                >
                  Ask EnumConnect to decide
                </Link>
              );
            }
            if (action.type === "view_profile") {
              return (
                <button
                  key={i}
                  type="button"
                  // Not designed as a destination — non-navigating
                  className="inline-flex h-9 items-center rounded-[var(--radius-md)] border border-[color:var(--color-primary)] px-3 text-[13px] font-bold text-[color:var(--color-primary)] hover:bg-[color:var(--color-bg-selected)]"
                >
                  View profile
                </button>
              );
            }
            if (action.type === "shortlist") {
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => setShortlisted((v) => !v)}
                  aria-pressed={shortlisted}
                  // Not designed as a destination — non-navigating
                  className="inline-flex h-9 items-center gap-1.5 rounded-[var(--radius-md)] border border-[color:var(--color-primary)] px-3 text-[13px] font-bold text-[color:var(--color-primary)] hover:bg-[color:var(--color-bg-selected)]"
                >
                  <span aria-hidden="true">{shortlisted ? "★" : "☆"}</span>
                  {shortlisted ? "Shortlisted" : "Shortlist"}
                </button>
              );
            }
            if (action.type === "select") {
              return (
                <button
                  key={i}
                  type="button"
                  // Not designed as a destination — non-navigating
                  className="inline-flex h-9 items-center rounded-[var(--radius-md)] bg-[color:var(--color-primary)] px-4 text-[13px] font-bold text-white hover:bg-[#17179b]"
                >
                  {action.label}
                </button>
              );
            }
            return null;
          })}
        </div>
      )}

      {/* Input */}
      <div className="flex gap-2 border-t border-[color:var(--color-border)] px-4 py-3">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write a message…"
          className="h-11 flex-1 rounded-[var(--radius-md)] border border-[color:var(--color-border-default)] bg-white px-3 text-[14px] text-[color:var(--color-text-primary)] outline-none placeholder:text-[color:var(--color-text-placeholder)] focus:border-[color:var(--color-border-focus)] focus:ring-1 focus:ring-[color:var(--color-border-focus)]"
        />
        <button
          type="button"
          // TODO: connect API — wire to real message send endpoint
          className="inline-flex h-11 items-center rounded-[var(--radius-md)] bg-[color:var(--color-primary)] px-5 text-[14px] font-bold text-white hover:bg-[#17179b]"
        >
          Send
        </button>
      </div>
    </div>
  );
}

// ─── Empty state (right panel) ─────────────────────────────────────────────────

function EmptyState() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
      <span className="grid size-14 place-items-center rounded-full bg-[#f1f1ff] text-[color:var(--color-primary)]">
        <EnvelopeIcon size={28} />
      </span>
      <div>
        <p className="text-[16px] font-bold text-[color:var(--color-text-primary)]">
          No messages yet
        </p>
        <p className={`mt-1 max-w-[300px] text-[13px] leading-5 ${grayText}`}>
          You can message your enumerators once you choose a team for a project.
          Phone numbers and emails are always hidden.
        </p>
      </div>
    </div>
  );
}

// ─── Root MessagesPage ─────────────────────────────────────────────────────────

type Props = {
  /**
   * Which conversation to open by default.
   * "none" = empty state (no conversations)
   * undefined = inbox (no thread pre-selected)
   * ConversationThread = open that specific thread
   */
  initialThread?: ConversationThread | null;
  conversations?: ConversationSummary[];
};

export function MessagesPage({ initialThread, conversations }: Props) {
  const hasConversations =
    conversations !== undefined && conversations.length > 0;

  const [activeThread, setActiveThread] = useState<ConversationThread | null>(
    initialThread ?? null,
  );
  const [query, setQuery] = useState("");

  // On mobile: when a thread is open, show only the thread (with a back button).
  // On desktop: always show split layout.

  const filtered = (conversations ?? []).filter(
    (c) =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.context.toLowerCase().includes(query.toLowerCase()),
  );

  // ── Empty state (no conversations at all) ──────────────────────────────────

  if (!hasConversations) {
    return (
      <div>
        <h1 className="text-[clamp(26px,4vw,34px)] font-extrabold text-[color:var(--color-text-primary)]">
          Messages
        </h1>
        <div className="mt-5 overflow-hidden rounded-[var(--radius-lg)] border border-[color:var(--color-border)] bg-[color:var(--color-bg-surface)]">
          <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr]">
            {/* Left pane */}
            <div className="border-b border-[color:var(--color-border)] lg:border-b-0 lg:border-r">
              <div className="p-4">
                <SearchInput value={query} onChange={setQuery} />
              </div>
              <p className={`px-4 pb-4 text-[13px] ${grayText}`}>
                No conversations yet
              </p>
            </div>
            {/* Right pane */}
            <div className="min-h-[400px]">
              <EmptyState />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── Mobile: thread open — show thread only ─────────────────────────────────
  if (activeThread) {
    return (
      <div>
        <h1 className="text-[clamp(26px,4vw,34px)] font-extrabold text-[color:var(--color-text-primary)]">
          Messages
        </h1>
        <div className="mt-5 overflow-hidden rounded-[var(--radius-lg)] border border-[color:var(--color-border)] bg-[color:var(--color-bg-surface)]">
          {/* On mobile: thread only. On desktop: split. */}
          <div className="grid h-[600px] grid-cols-1 lg:grid-cols-[300px_1fr]">
            {/* Left list — hidden on mobile when thread open */}
            <div className="hidden flex-col border-r border-[color:var(--color-border)] lg:flex">
              <div className="p-3">
                <SearchInput value={query} onChange={setQuery} />
              </div>
              <div className="flex-1 overflow-y-auto divide-y divide-[color:var(--color-border)]">
                {filtered.map((conv) => (
                  <ConvRow
                    key={conv.id}
                    conv={conv}
                    selected={activeThread?.id === conv.id}
                    onClick={() => {
                      if (conv.id === CHINEDU_THREAD.id) setActiveThread(CHINEDU_THREAD);
                      else if (conv.id === IBRAHIM_THREAD.id) setActiveThread(IBRAHIM_THREAD);
                      else setActiveThread(null); // other threads not designed
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Thread pane */}
            <div className="flex flex-col overflow-hidden">
              <ThreadView
                thread={activeThread}
                onBack={() => setActiveThread(null)}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── Inbox list (mobile: list only; desktop: split with no thread selected) ──
  return (
    <div>
      <h1 className="text-[clamp(26px,4vw,34px)] font-extrabold text-[color:var(--color-text-primary)]">
        Messages
      </h1>
      <div className="mt-5 overflow-hidden rounded-[var(--radius-lg)] border border-[color:var(--color-border)] bg-[color:var(--color-bg-surface)]">
        {/* Full-width search on mobile, split on desktop */}
        <div className="p-3 lg:hidden">
          <SearchInput value={query} onChange={setQuery} />
        </div>

        <div className="grid grid-cols-1 lg:h-[600px] lg:grid-cols-[300px_1fr]">
          {/* List (full width on mobile; left panel on desktop) */}
          <div className="flex flex-col lg:border-r lg:border-[color:var(--color-border)]">
            <div className="hidden p-3 lg:block">
              <SearchInput value={query} onChange={setQuery} />
            </div>
            <div className="divide-y divide-[color:var(--color-border)] lg:flex-1 lg:overflow-y-auto">
              {filtered.map((conv) => (
                <ConvRow
                  key={conv.id}
                  conv={conv}
                  selected={false}
                  onClick={() => {
                    if (conv.id === CHINEDU_THREAD.id) setActiveThread(CHINEDU_THREAD);
                    else if (conv.id === IBRAHIM_THREAD.id) setActiveThread(IBRAHIM_THREAD);
                    // Other threads not designed — remain non-navigating
                  }}
                />
              ))}
            </div>
          </div>

          {/* Right panel on desktop — empty until a thread is selected */}
          <div className="hidden lg:block">
            <EmptyState />
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Search input ──────────────────────────────────────────────────────────────

function SearchInput({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="relative">
      <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-[color:var(--color-text-placeholder)]">
        <SearchIcon size={15} />
      </span>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search messages"
        className="h-10 w-full rounded-[var(--radius-md)] border border-[color:var(--color-border-default)] bg-white pl-9 pr-3 text-[13px] text-[color:var(--color-text-primary)] outline-none placeholder:text-[color:var(--color-text-placeholder)] focus:border-[color:var(--color-border-focus)] focus:ring-1 focus:ring-[color:var(--color-border-focus)]"
      />
    </div>
  );
}
