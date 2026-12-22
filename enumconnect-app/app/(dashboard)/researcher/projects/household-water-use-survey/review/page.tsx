import { FieldworkMonitoring } from "@/features/projects/components/FieldworkMonitoring";
import type {
  EnumeratorSubmission,
  FieldworkMonitoringProps,
  PaymentsPageData,
  ProgressTabData,
  StepperStage,
  TeamTabData,
} from "@/features/projects/types/fieldworkMonitoring";
import { routes } from "@/features/dashboard/lib/routes";

// TODO: connect API — when the backend is ready, replace the stub data below
// with real fetches keyed to this project's ID, e.g.:
//   const project      = await getProjectById("household-water-use-survey");
//   const submissions  = await getProjectSubmissions(...);
//   const progressData = await getProjectProgressData(...);
//   const teamData     = await getProjectTeamData(...);
//   const paymentsData = await getProjectPaymentsData(...);

const PROJECT_SLUG = "household-water-use-survey";

const stepper: StepperStage[] = [
  { id: "published",     label: "Published",     status: "done" },
  { id: "team-selected", label: "Team selected", status: "done" },
  { id: "funded",        label: "Funded",        status: "done" },
  { id: "in-progress",   label: "In progress",   status: "done" },
  { id: "review",        label: "Review",        status: "current" },
  { id: "completed",     label: "Completed",     status: "upcoming" },
  { id: "paid-out",      label: "Paid out",      status: "upcoming" },
];

// Submission IDs match the enumerator slug used in the review route
const submissions: EnumeratorSubmission[] = [
  {
    id: "aisha-b",
    name: "Aisha B.",
    initials: "AB",
    lga: "Tarauni LGA",
    submittedAt: "Fri 28 Nov",
    responsesCount: 40,
    flaggedCount: 0,
    status: "ready",
  },
  {
    id: "fatima-s",
    name: "Fatima S.",
    initials: "FS",
    lga: "Tarauni LGA",
    submittedAt: "Thu 27 Nov",
    responsesCount: 40,
    flaggedCount: 0,
    status: "ready",
  },
  {
    id: "zainab-y",
    name: "Zainab Y.",
    initials: "ZY",
    lga: "Nassarawa LGA",
    submittedAt: "Fri 28 Nov",
    responsesCount: 40,
    flaggedCount: 1,
    status: "ready",
  },
  {
    id: "chinedu-o",
    name: "Chinedu O.",
    initials: "CO",
    lga: "Nassarawa LGA",
    submittedAt: "Fri 28 Nov",
    responsesCount: 40,
    flaggedCount: 1,
    status: "sent_back",
  },
  {
    id: "ibrahim-m",
    name: "Ibrahim M.",
    initials: "IM",
    lga: "Nassarawa LGA",
    submittedAt: "Fri 28 Nov",
    responsesCount: 40,
    flaggedCount: 0,
    status: "approved",
  },
];

const progressData: ProgressTabData = {
  stats: [
    { label: "Households done",       value: "104 of 200", caption: "52% of the target",                    progressPct: 52 },
    { label: "Plan for end of today", value: "120",        caption: "On track. 16 more expected today." },
    { label: "Need a look",           value: "3",          caption: "Responses flagged by automatic checks", accent: "warn" },
    { label: "Last update",           value: "3:41 pm",    caption: "Responses arrive as each phone syncs" },
  ],
  enumerators: [
    { id: "ibrahim-m",  name: "Ibrahim M.", initials: "IM", lga: "Nassarawa LGA", done: "19 of 40", donePct: 47, barAccent: "trust", today: 3, lastSync: "1:12 pm",  status: "on_track" },
    { id: "aisha-b",    name: "Aisha B.",   initials: "AB", lga: "Tarauni LGA",   done: "27 of 40", donePct: 67, barAccent: "trust", today: 7, lastSync: "3:41 pm",  status: "on_track" },
    { id: "fatima-s",   name: "Fatima S.",  initials: "FS", lga: "Tarauni LGA",   done: "24 of 40", donePct: 60, barAccent: "trust", today: 6, lastSync: "3:20 pm",  status: "on_track" },
    { id: "chinedu-o",  name: "Chinedu O.", initials: "CO", lga: "Nassarawa LGA", done: "19 of 40", donePct: 47, barAccent: "trust", today: 5, lastSync: "2:58 pm",  status: "on_track" },
    { id: "zainab-y",   name: "Zainab Y.",  initials: "ZY", lga: "Nassarawa LGA", done: "15 of 40", donePct: 37, barAccent: "warn",  today: 4, lastSync: "12:15 pm", status: "behind" },
  ],
  targetPerEnumerator: 40,
  needALook: [
    { id: "n1", label: "Household 14 · Aisha B.",         reason: "Finished in 4 min. Most take about 19.",  href: `/researcher/projects/${PROJECT_SLUG}/flagged/household-14` },
    { id: "n2", label: "Household 31 · Chinedu O.",       reason: "Location is outside the project area.",   href: `/researcher/projects/${PROJECT_SLUG}/flagged/household-31` },
    { id: "n3", label: "Households 9 and 12 · Zainab Y.", reason: "Answers are almost the same.",            href: `/researcher/projects/${PROJECT_SLUG}/flagged/households-9-12` },
  ],
  dailyBars: [
    { label: "Mon 24", value: 38 },
    { label: "Tue 25", value: 41 },
    { label: "Wed 26", value: 25, isToday: true },
    { label: "Thu 27", value: null },
    { label: "Fri 28", value: null },
  ],
  dailyTarget: "40 households",
  footerNote: '"Last sync" is when that phone last sent responses. Work collected offline shows up after it syncs.',
};

const teamData: TeamTabData = {
  authBannerText:
    "Authorization ready. Your required documents were checked on 18 Nov, so field passes are active for your team.",
  members: [
    { id: "m1", name: "Ibrahim Musa",   enumId: "EC-48213", initials: "IM", area: "Nassarawa LGA · Gama, Kawo", dates: "24–28 Nov", passNumber: "EC-PASS-7Q4K-2291", status: "active",  statusDetail: "" },
    { id: "m2", name: "Aisha Yusuf",    enumId: "EC-51907", initials: "AY", area: "Tarauni LGA · Unguwa Uku",  dates: "24–28 Nov", passNumber: "EC-PASS-8M2D-1180", status: "active",  statusDetail: "" },
    { id: "m3", name: "Chinedu Okafor", enumId: "EC-39022", initials: "CO", area: "Nassarawa LGA · Hotoro",    dates: "24–28 Nov", passNumber: "EC-PASS-3T9X-4402", status: "active",  statusDetail: "" },
    { id: "m4", name: "Fatima Bello",   enumId: "EC-60115", initials: "FB", area: "Tarauni LGA · Daneji",      dates: "24–28 Nov", passNumber: "Not issued yet",    status: "pending", statusDetail: "Waiting for ID check" },
    { id: "m5", name: "Musa Sani",      enumId: "EC-47781", initials: "MS", area: "Nassarawa LGA",             dates: "24–28 Nov", passNumber: "EC-PASS-1A7B-0099", status: "revoked", statusDetail: "Removed from team 25 Nov" },
  ],
  selectedPassMemberId: "m1",
  fieldPass: {
    memberName: "Ibrahim Musa",
    initials: "IM",
    enumId: "EC-48213",
    project: "Household water use (EC-P-0412)",
    area: "Nassarawa LGA · Gama, Kawo",
    valid: "24 to 28 Nov 2026",
    contact: "Chiamaka O., UNN",
    passNumber: "EC-PASS-7Q4K-2291",
    status: "active",
  },
  infoNotes: [
    "A pass covers one enumerator, this project, these areas and these dates. It stops working when you remove someone, the dates end, or a document expires.",
    "A pass shows the enumerator is assigned to your project. It does not replace ethics approval, site permission or each respondent's consent.",
  ],
};

const paymentsData: PaymentsPageData = {
  stats: {
    paidIn:            { value: 110_000, caption: "1 project funded" },
    paidToEnumerators: { value:  60_000, caption: "3 payouts" },
    waitingApproval:   { value:  40_000, caption: "2 enumerators" },
    serviceFees:       { value:  10_000, caption: "10% of fieldwork" },
  },
  transactions: [
    { id: "t1", date: "28 Nov", what: "Payout to Ibrahim Musa",   whatDetail: "Household water use survey · 40 approved", reference: "PSK-PO-88213",  amount: 20_000,  status: "successful" },
    { id: "t2", date: "28 Nov", what: "Payout to Aisha Yusuf",    whatDetail: "Household water use survey · 40 approved", reference: "PSK-PO-88214",  amount: 20_000,  status: "processing" },
    { id: "t3", date: "27 Nov", what: "Payout to Chinedu Okafor", whatDetail: "Household water use survey · 20 approved", reference: "PSK-PO-88190",  amount: 20_000,  status: "successful" },
    { id: "t4", date: "20 Nov", what: "Project funded · bank transfer", whatDetail: "Household water use survey",         reference: "PSK-TRF-55102", amount: 110_000, status: "received" },
    { id: "t5", date: "20 Nov", what: "Card payment",              whatDetail: "Household water use survey",             reference: "PSK-CRD-55087", amount: 110_000, status: "failed",  statusNote: "Not charged" },
    { id: "t6", date: "14 Oct", what: "Refund of unused funds",   whatDetail: "Market prices study",                    reference: "PSK-RF-30411",  amount: 6_000,   status: "refunded" },
  ],
  projectSummary: {
    projectTitle: "Household water use survey",
    funded: 110_000,
    paidToEnumerators: 60_000,
    waitingApproval: 40_000,
    serviceFee: 10_000,
    remainderLabel: "Not yet used",
    remainder: 0,
  },
  projectOptions: ["Household water use survey", "Clinic exit interviews", "Market prices study"],
};

const props: FieldworkMonitoringProps & {
  bannerLine2?: string;
  paymentsData?: PaymentsPageData;
} = {
  project: {
    id: PROJECT_SLUG,
    title: "Household water use survey",
    status: "Review",
    location: "Kano · Nassarawa and Tarauni LGAs",
    fieldworkEndDate: "2024-11-28",
    responsesCount: 200,
    teamCount: 5,
  },
  stepper,
  bannerMessage: "All 5 enumerators have submitted. Review by Fri, 5 Dec.",
  bannerLine2: "Each enumerator is paid after approval. Unreviewed work goes to our team for review.",
  stats: {
    responsesSubmitted: { value: 200, caption: "Target reached" },
    approved:           { value: "1 of 5", caption: "Ibrahim M. · ₦20,000 paid" },
    waitingForYou:      { value: 3, caption: "Enumerators to review" },
    sentBack:           { value: 1, caption: "Chinedu O. is replying" },
  },
  payPerEnumerator: "₦20,000",
  submissions,
  progressData,
  teamData,
  paymentsData,
};

export default function FieldworkMonitoringPage() {
  return <FieldworkMonitoring {...props} />;
}
