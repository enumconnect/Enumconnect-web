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

// ─── Screen 2: Enumerator review ("Aisha B.'s work") ─────────────────────────

export type ResponseCheckStatus = "pass" | "flag_checked" | "rejected";

export type ResponseRow = {
  id: string;
  householdNumber: number;
  area: string;
  /** e.g. "22 min" */
  timeTaken: string;
  checkStatus: ResponseCheckStatus;
};

export type FlagCheckedNote = {
  householdLabel: string;
  /** What you asked + enumerator reply */
  reply: string;
  conversationHref: string;
};

export type EnumeratorReviewData = {
  enumeratorId: string;
  enumeratorName: string;
  initials: string;
  /** e.g. "Ready to review" */
  statusLabel: string;
  /** e.g. "Household water use survey · Tarauni LGA · Submitted Fri 28 Nov, 4:10 pm" */
  meta: string;
  projectTitle: string;
  projectId: string;
  backHref: string;
  /** All response rows */
  responses: ResponseRow[];
  /** Pay per approval, used to compute pay-on-approval */
  payPerResponse: number;
  flagCheckedNotes: FlagCheckedNote[];
};

// ─── Screen 3: Approve modal ──────────────────────────────────────────────────

export type ApproveModalData = {
  enumeratorName: string;
  responsesApproved: number;
  totalResponses: number;
  payAmount: number;
  /** e.g. "Bank account on file" */
  paidTo: string;
};

// ─── Screens 4 & 5: Correction / Reject modal (shared shape) ─────────────────

export type RadioOption = {
  id: string;
  label: string;
};

export type ActionModalData = {
  /** Modal heading, e.g. "Ask Chinedu to fix Household 31?" */
  title: string;
  /** Short body paragraph below heading */
  description: string;
  /** Field label for the radio group, e.g. "What needs fixing?" */
  radioLabel: string;
  options: RadioOption[];
  /** Label for the note textarea, e.g. "Note to Chinedu" */
  noteLabel: string;
  defaultNote: string;
  /** Heading inside the amber info box */
  whatsNextTitle: string;
  whatsNextBody: string;
  /** Confirm button label, e.g. "Send for correction" or "Reject response" */
  confirmLabel: string;
};

// ─── Screen 6: Rate your team ─────────────────────────────────────────────────

export type RatableEnumerator = {
  id: string;
  name: string;
  initials: string;
  /** e.g. "40 of 40 approved · Nassarawa LGA" */
  summaryLine: string;
  approvedCount: number;
  totalCount: number;
  rejectedCount: number;
};

export type SavedRating = {
  enumeratorId: string;
  overall: number;
  quality: number;
  onTime: number;
  followedInstructions: number;
  comment: string;
  trusted: boolean;
};

export type RateTeamData = {
  projectId: string;
  projectTitle: string;
  rateDeadline: string;
  enumerators: RatableEnumerator[];
  /** Pre-saved ratings — empty until user submits */
  savedRatings: SavedRating[];
  /** IDs already in trusted team before this rating session */
  trustedTeamIds: string[];
  /** href to go back */
  backHref: string;
  /** href to close project after rating */
  closeProjectHref: string;
};

// ─── Screen 7: Payments ───────────────────────────────────────────────────────

export type PaymentTxStatus =
  | "successful"
  | "processing"
  | "received"
  | "failed"
  | "refunded";

export type PaymentTransaction = {
  id: string;
  date: string;
  /** Primary line, e.g. "Payout to Ibrahim Musa" */
  what: string;
  /** Secondary line, e.g. "Household water use survey · 40 approved" */
  whatDetail?: string;
  reference: string;
  amount: number;
  status: PaymentTxStatus;
  /** Extra note under status, e.g. "Not charged" */
  statusNote?: string;
};

export type ProjectFinanceSummary = {
  projectTitle: string;
  funded: number;
  paidToEnumerators: number;
  waitingApproval: number;
  serviceFee: number;
  /** "Not yet used" (payments) or "Refunded" or "Left over" depending on context */
  remainderLabel: string;
  remainder: number;
};

export type PaymentsPageData = {
  stats: {
    paidIn: { value: number; caption: string };
    paidToEnumerators: { value: number; caption: string };
    waitingApproval: { value: number; caption: string };
    serviceFees: { value: number; caption: string };
  };
  transactions: PaymentTransaction[];
  projectSummary: ProjectFinanceSummary;
  /** All project titles for the "Change project" dropdown */
  projectOptions: string[];
};

// ─── Screen 8: Project complete ───────────────────────────────────────────────

export type CompletedStepperStage = {
  label: string;
  date: string;
};

export type DatasetDownload = {
  label: string;
  description: string;
  sizeLabel: string;
};

export type ProjectCompleteData = {
  projectId: string;
  projectTitle: string;
  closedDate: string;
  stats: {
    approvedResponses: { value: number; caption: string };
    enumeratorsPaid: { value: number; caption: string };
    rejectedResponses: { value: number; caption: string };
    totalSpent: { value: string; caption: string };
  };
  completedStepper: CompletedStepperStage[];
  datasetDescription: string;
  downloads: DatasetDownload[];
  financeSummary: ProjectFinanceSummary;
  /** All project titles for the "Change project" dropdown */
  projectOptions: string[];
  /** Number of enumerators for "Run this again" copy */
  teamSize: number;
};
