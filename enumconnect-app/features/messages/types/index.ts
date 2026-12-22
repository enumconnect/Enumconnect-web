// Types for the Messages and Notifications features.
// TODO: connect API — replace static stub data in page files with real fetches.

// ─── Conversations ─────────────────────────────────────────────────────────────

export type ConversationStatus =
  | "rejected_waiting"   // Chinedu — amber badge "Rejected · Waiting for you"
  | "applicant_pending"  // Ibrahim — amber badge "Applicant · Not selected yet"
  | "active"             // general thread, no badge
  | "support";           // EnumConnect team

export type ConversationSummary = {
  id: string;
  /** Display initials, e.g. "CO" */
  initials: string;
  /** e.g. "Chinedu O." */
  name: string;
  /** Context line under name, e.g. "Household 31" or "Household water use survey" */
  context: string;
  /** Short preview of last message */
  preview: string;
  /** e.g. "10:42 am" or "Thu" */
  time: string;
  status: ConversationStatus;
};

export type MessageBubble = {
  id: string;
  /** "sent" = researcher's message (navy, right); "received" = enumerator's (white, left) */
  direction: "sent" | "received";
  text: string;
  time: string;
};

export type ThreadAction =
  | { type: "accept_approve" }
  | { type: "ask_revisit" }
  | { type: "ask_enumconnect"; href: string }
  | { type: "view_profile" }
  | { type: "shortlist" }
  | { type: "select"; label: string };

export type ConversationThread = {
  id: string;
  initials: string;
  name: string;
  /** e.g. "Household water use survey · About Household 31" */
  subtitle: string;
  statusBadge?: { label: string; variant: "amber" | "blue" | "green" };
  /** Grey pill in center of thread, e.g. "You rejected Household 31 · Mon 1 Dec" */
  systemNote?: string;
  messages: MessageBubble[];
  /** Note shown after the last received bubble */
  privacyNote?: string;
  actions: ThreadAction[];
};

// ─── Notifications ─────────────────────────────────────────────────────────────

export type NotificationKind =
  | "new_application"
  | "invite_accepted"
  | "invite_declined"
  | "invites_sent"
  | "project_posted";

export type NotificationItem = {
  id: string;
  kind: NotificationKind;
  title: string;
  description: string;
  time: string;
  read: boolean;
};
