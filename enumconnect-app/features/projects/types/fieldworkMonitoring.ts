// Types for the Fieldwork and Monitoring screen (Review work tab).
// TODO: connect API — replace these with real data from your project-detail endpoint.

// ─── Project header ────────────────────────────────────────────────────────────

export type ProjectReviewStatus = "Review" | "Active" | "Recruiting" | "Completed";

export type ProjectHeader = {
  id: string;
  title: string;
  status: ProjectReviewStatus;
  /** e.g. "Kano · Nassarawa and Tarauni LGAs" */
  location: string;
  /** ISO date string, e.g. "2024-11-28" */
  fieldworkEndDate: string;
  /** Count of responses for the Responses tab label */
  responsesCount: number;
  /** Count of team members for the Team tab label */
  teamCount: number;
};

// ─── Stepper ───────────────────────────────────────────────────────────────────

export type StepperStageStatus = "done" | "current" | "upcoming";

export type StepperStage = {
  id: string;
  label: string;
  status: StepperStageStatus;
};

// ─── Stat cards ────────────────────────────────────────────────────────────────

export type ReviewStats = {
  responsesSubmitted: { value: number; caption: string };
  approved: { value: string; caption: string };
  waitingForYou: { value: number; caption: string };
  sentBack: { value: number; caption: string };
};

// ─── Work submitted table ──────────────────────────────────────────────────────

export type SubmissionStatus = "ready" | "sent_back" | "approved";

export type EnumeratorSubmission = {
  id: string;
  /** Display name, e.g. "Amina B." */
  name: string;
  /** Two-letter initials for the avatar, e.g. "AB" */
  initials: string;
  /** e.g. "Nassarawa LGA" */
  lga: string;
  /** Formatted date string, e.g. "Fri 25 Nov" */
  submittedAt: string;
  responsesCount: number;
  /** Number of flagged responses */
  flaggedCount: number;
  status: SubmissionStatus;
};

// ─── Full screen props (Review work tab) ──────────────────────────────────────

export type FieldworkMonitoringProps = {
  project: ProjectHeader;
  stepper: StepperStage[];
  /** Info-banner message text */
  bannerMessage: string;
  stats: ReviewStats;
  /** Pay per enumerator, formatted, e.g. "₦22,000" */
  payPerEnumerator: string;
  submissions: EnumeratorSubmission[];
  /** Optional — when provided the Progress tab is rendered */
  progressData?: ProgressTabData;
  /** Optional — when provided the Team tab is rendered */
  teamData?: TeamTabData;
};

// ─── Progress tab ──────────────────────────────────────────────────────────────

export type ProgressStat = {
  label: string;
  /** Big display value, e.g. "104 of 200" or "120" or "3:41 pm" */
  value: string;
  /** Smaller caption below the value */
  caption: string;
  /** Optional 0-100 progress bar fill percentage */
  progressPct?: number;
  /** Optional accent colour for the value */
  accent?: "trust" | "warn" | "default";
};

export type EnumeratorProgressRow = {
  id: string;
  name: string;
  initials: string;
  lga: string;
  /** e.g. "19 of 40" */
  done: string;
  /** 0-100 for the mini progress bar */
  donePct: number;
  /** Bar colour: green = on track, amber = behind */
  barAccent: "trust" | "warn";
  /** Responses collected today */
  today: number;
  /** e.g. "1:12 pm today" */
  lastSync: string;
  status: "on_track" | "behind";
};

export type NeedALookItem = {
  id: string;
  /** e.g. "Household 14 · Aisha B." */
  label: string;
  /** Short reason, e.g. "Finished in 4 min. Most take about 19." */
  reason: string;
  /** href for the Review link — use "#" + TODO comment until route exists */
  href: string;
};

export type DailyBar = {
  /** e.g. "Mon 24" */
  label: string;
  value: number | null;
  /** True for today's bar */
  isToday?: boolean;
};

export type ProgressTabData = {
  stats: [ProgressStat, ProgressStat, ProgressStat, ProgressStat];
  enumerators: EnumeratorProgressRow[];
  targetPerEnumerator: number;
  needALook: NeedALookItem[];
  dailyBars: DailyBar[];
  /** e.g. "40 households" */
  dailyTarget: string;
  footerNote: string;
};

// ─── Enumerator drawer ────────────────────────────────────────────────────────

export type DayEntry = {
  /** e.g. "Mon 24 Nov" */
  label: string;
  areas: string;
  /** e.g. 6 or "4 so far" */
  count: string | number;
  isToday?: boolean;
};

export type EnumeratorDrawerData = {
  id: string;
  name: string;
  initials: string;
  /** e.g. "Nassarawa LGA · Hausa, English" */
  meta: string;
  rating: number;
  isVerified: boolean;
  /** e.g. "15 of 40" */
  progress: string;
  /** 0–100 */
  progressPct: number;
  progressAccent: "trust" | "warn";
  /** e.g. "Behind" */
  progressLabel: string;
  progressNote: string;
  days: DayEntry[];
  lastSync: string;
  avgTimePerHousehold: string;
  /** e.g. "1 (Households 9 and 12)" */
  flaggedResponses: string;
  lateNote: string;
  /** href for the message action */
  messageHref: string;
};

// ─── Team & field passes tab ──────────────────────────────────────────────────

export type PassStatus = "active" | "pending" | "revoked";

export type TeamMember = {
  id: string;
  name: string;
  /** Enumerator ID, e.g. "EC-48213" */
  enumId: string;
  initials: string;
  area: string;
  dates: string;
  passNumber: string;
  status: PassStatus;
  /** Detail under status badge, e.g. "Waiting for ID check" or "Removed from team 25 Nov" */
  statusDetail?: string;
};

export type FieldPassCard = {
  memberName: string;
  initials: string;
  enumId: string;
  project: string;
  area: string;
  valid: string;
  contact: string;
  passNumber: string;
  status: PassStatus;
};

export type TeamTabData = {
  authBannerText: string;
  members: TeamMember[];
  /** The currently selected field pass to show in the right panel */
  selectedPassMemberId: string;
  fieldPass: FieldPassCard;
  infoNotes: string[];
};

// ─── Flagged household page ────────────────────────────────────────────────────

export type FlagReason = {
  label: string;
  detail: string;
};

export type CheckItem = {
  label: string;
  passed: boolean;
};

export type AnswerRow = {
  questionNumber: number;
  question: string;
  answer: string;
};

export type FlaggedHouseholdData = {
  householdNumber: number;
  /** e.g. "Needs a look" */
  badgeLabel: string;
  /** e.g. "Household water use survey · Collected by Aisha B. · Tarauni LGA · Wed 26 Nov, 3:36 pm" */
  meta: string;
  /** Back-link label, e.g. "Back to progress" */
  backLabel: string;
  backHref: string;
  flagReasons: FlagReason[];
  checks: CheckItem[];
  answers: AnswerRow[];
  totalAnswers: number;
  enumeratorName: string;
};
