import { PaymentsPage } from "@/features/projects/components/PaymentsPage";
import type { PaymentsPageData } from "@/features/projects/types/fieldworkMonitoring";

// TODO: connect API — replace stubData with:
//   const data = await getPaymentsData();

const stubData: PaymentsPageData = {
  stats: {
    paidIn:             { value: 110_000, caption: "1 project funded" },
    paidToEnumerators:  { value:  60_000, caption: "3 payouts" },
    waitingApproval:    { value:  40_000, caption: "2 enumerators" },
    serviceFees:        { value:  10_000, caption: "10% of fieldwork" },
  },
  transactions: [
    {
      id: "t1",
      date: "28 Nov",
      what: "Payout to Ibrahim Musa",
      whatDetail: "Household water use survey · 40 approved",
      reference: "PSK-PO-88213",
      amount: 20_000,
      status: "successful",
    },
    {
      id: "t2",
      date: "28 Nov",
      what: "Payout to Aisha Yusuf",
      whatDetail: "Household water use survey · 40 approved",
      reference: "PSK-PO-88214",
      amount: 20_000,
      status: "processing",
    },
    {
      id: "t3",
      date: "27 Nov",
      what: "Payout to Chinedu Okafor",
      whatDetail: "Household water use survey · 20 approved",
      reference: "PSK-PO-88190",
      amount: 20_000,
      status: "successful",
    },
    {
      id: "t4",
      date: "20 Nov",
      what: "Project funded · bank transfer",
      whatDetail: "Household water use survey",
      reference: "PSK-TRF-55102",
      amount: 110_000,
      status: "received",
    },
    {
      id: "t5",
      date: "20 Nov",
      what: "Card payment",
      whatDetail: "Household water use survey",
      reference: "PSK-CRD-55087",
      amount: 110_000,
      status: "failed",
      statusNote: "Not charged",
    },
    {
      id: "t6",
      date: "14 Oct",
      what: "Refund of unused funds",
      whatDetail: "Market prices study",
      reference: "PSK-RF-30411",
      amount: 6_000,
      status: "refunded",
    },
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
  projectOptions: [
    "Household water use survey",
    "Clinic exit interviews",
    "Market prices study",
  ],
};

export default function PaymentsPageRoute() {
  return (
    <div className="mx-auto w-full max-w-[1200px]">
      <PaymentsPage data={stubData} />
    </div>
  );
}
