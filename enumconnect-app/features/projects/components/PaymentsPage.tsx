"use client";

import { useState } from "react";
import { ChevronDownIcon, DownloadIcon } from "@/components/ui/Icons";
import { card, grayText } from "@/features/projects/components/WizardParts";
import type {
  PaymentTransaction,
  PaymentTxStatus,
  PaymentsPageData,
  ProjectFinanceSummary,
} from "@/features/projects/types/fieldworkMonitoring";

// ─── Helpers ───────────────────────────────────────────────────────────────────

const chip = "rounded-md px-2 py-0.5 text-[11px] leading-4 font-semibold";

function fmt(n: number) {
  return `₦${n.toLocaleString("en-NG")}`;
}

// ─── Stat card ─────────────────────────────────────────────────────────────────

function StatCard({
  label,
  value,
  caption,
}: {
  label: string;
  value: number;
  caption: string;
}) {
  return (
    <div className={`${card} p-5`}>
      <p className={`text-[13px] leading-4 ${grayText}`}>{label}</p>
      <p className="mt-1 text-[clamp(24px,3.5vw,32px)] font-extrabold leading-none text-[color:var(--color-text-primary)]">
        {fmt(value)}
      </p>
      <p className={`mt-1.5 text-[12px] leading-4 ${grayText}`}>{caption}</p>
    </div>
  );
}

// ─── Status badge ──────────────────────────────────────────────────────────────

const TX_STATUS: Record<PaymentTxStatus, { label: string; cls: string }> = {
  successful: {
    label: "Successful",
    cls: "bg-[color:var(--color-banner-bg)] text-[color:var(--color-banner-text)]",
  },
  processing: { label: "Processing", cls: "bg-[#e3f2ff] text-[#1d5fbf]" },
  received:   {
    label: "Received",
    cls: "bg-[color:var(--color-banner-bg)] text-[color:var(--color-banner-text)]",
  },
  failed:     { label: "Failed",    cls: "bg-[#fdecec] text-[#c62828]" },
  refunded:   { label: "Refunded",  cls: "bg-[#fff3e0] text-[#b45309]" },
};

function TxStatusBadge({ status }: { status: PaymentTxStatus }) {
  const { label, cls } = TX_STATUS[status];
  return <span className={`${chip} ${cls}`}>{label}</span>;
}

// ─── Filter pills ──────────────────────────────────────────────────────────────

type TxFilter = "all" | "paid_in" | "payouts" | "refunds";

const FILTERS: { id: TxFilter; label: string }[] = [
  { id: "all",      label: "All" },
  { id: "paid_in",  label: "Paid in" },
  { id: "payouts",  label: "Payouts" },
  { id: "refunds",  label: "Refunds" },
];

function filterTx(txs: PaymentTransaction[], f: TxFilter): PaymentTransaction[] {
  if (f === "paid_in")  return txs.filter((t) => t.status === "received");
  if (f === "payouts")  return txs.filter((t) => t.what.startsWith("Payout"));
  if (f === "refunds")  return txs.filter((t) => t.status === "refunded");
  return txs;
}

// ─── Desktop transaction row ───────────────────────────────────────────────────

function TxRow({ tx }: { tx: PaymentTransaction }) {
  return (
    <tr className="border-t border-[color:var(--color-border)] transition-colors hover:bg-[color:var(--color-bg-subtle)]">
      <td className={`whitespace-nowrap px-4 py-4 text-[13px] sm:px-5 ${grayText}`}>
        {tx.date}
      </td>
      <td className="px-4 py-4 sm:px-5">
        <p className="text-[14px] font-semibold text-[color:var(--color-text-primary)]">
          {tx.what}
        </p>
        {tx.whatDetail && (
          <p className={`mt-0.5 text-[12px] leading-4 ${grayText}`}>
            {tx.whatDetail}
          </p>
        )}
      </td>
      <td className={`whitespace-nowrap px-4 py-4 font-mono text-[13px] sm:px-5 ${grayText}`}>
        {tx.reference}
      </td>
      <td className="whitespace-nowrap px-4 py-4 text-[14px] font-semibold text-[color:var(--color-text-primary)] sm:px-5">
        {fmt(tx.amount)}
      </td>
      <td className="px-4 py-4 sm:px-5">
        <div className="flex flex-col gap-0.5">
          <TxStatusBadge status={tx.status} />
          {tx.statusNote && (
            <span className={`text-[11px] leading-4 ${grayText}`}>
              {tx.statusNote}
            </span>
          )}
        </div>
      </td>
    </tr>
  );
}

// ─── Mobile transaction card ───────────────────────────────────────────────────

function TxCard({ tx }: { tx: PaymentTransaction }) {
  return (
    <li className={`${card} p-4`}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[14px] font-semibold text-[color:var(--color-text-primary)]">
            {tx.what}
          </p>
          {tx.whatDetail && (
            <p className={`mt-0.5 text-[12px] leading-4 ${grayText}`}>
              {tx.whatDetail}
            </p>
          )}
        </div>
        <TxStatusBadge status={tx.status} />
      </div>
      <div className={`mt-3 flex items-center justify-between border-t border-[color:var(--color-border)] pt-3 text-[12px] ${grayText}`}>
        <span>{tx.date}</span>
        <span className="font-mono">{tx.reference}</span>
        <span className="font-semibold text-[color:var(--color-text-primary)]">
          {fmt(tx.amount)}
        </span>
      </div>
    </li>
  );
}

// ─── Project finance summary (right panel) ────────────────────────────────────

function FinanceSummary({
  summary,
  projectOptions,
}: {
  summary: ProjectFinanceSummary;
  projectOptions: string[];
}) {
  const [selected, setSelected] = useState(summary.projectTitle);

  return (
    <aside className="flex flex-col gap-4">
      <div className={`${card} p-5`}>
        <p className="text-[16px] font-extrabold text-[color:var(--color-text-primary)]">
          {selected}
        </p>

        {/* Change project select */}
        <div className="relative mt-3">
          <select
            value={selected}
            onChange={(e) => setSelected(e.target.value)}
            className="h-10 w-full appearance-none rounded-[var(--radius-md)] border border-[color:var(--color-border-default)] bg-white pl-3 pr-9 text-[13px] text-[color:var(--color-text-primary)] outline-none focus:border-[color:var(--color-primary)]"
          >
            {projectOptions.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-[color:var(--color-text-secondary)]">
            <ChevronDownIcon size={15} />
          </span>
        </div>

        {/* Line items */}
        <dl className="mt-4 flex flex-col gap-2.5">
          {[
            { label: "Funded",                value: summary.funded },
            { label: "Paid to enumerators",   value: summary.paidToEnumerators },
            { label: "Waiting for your approval", value: summary.waitingApproval },
            { label: "Service fee",           value: summary.serviceFee },
          ].map(({ label, value }) => (
            <div key={label} className="flex items-center justify-between gap-4">
              <dt className={`text-[13px] ${grayText}`}>{label}</dt>
              <dd className="text-[13px] font-semibold text-[color:var(--color-text-primary)]">
                {fmt(value)}
              </dd>
            </div>
          ))}

          <div className="my-1 border-t border-[color:var(--color-border)]" />

          <div className="flex items-center justify-between gap-4">
            <dt className={`text-[13px] ${grayText}`}>{summary.remainderLabel}</dt>
            <dd className="text-[14px] font-extrabold text-[color:var(--color-text-primary)]">
              {fmt(summary.remainder)}
            </dd>
          </div>
        </dl>

        {/* Action buttons */}
        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            className="inline-flex h-9 items-center rounded-[var(--radius-md)] border border-[color:var(--color-primary)] px-4 text-[13px] font-bold text-[color:var(--color-primary)] hover:bg-[color:var(--color-bg-selected)]"
          >
            View receipt
          </button>
          <a
            href="/researcher/help/report"
            className="text-[13px] font-bold text-[color:var(--color-primary)] hover:underline"
          >
            Report a problem
          </a>
        </div>
      </div>

      {/* Paystack note */}
      <div className="rounded-[var(--radius-lg)] bg-[#e3f2ff] px-4 py-3 text-[13px] leading-5 text-[#1d5fbf]">
        A payment only shows as received after Paystack confirms it. A
        screenshot or bank alert is not enough.
      </div>
    </aside>
  );
}

// ─── Root PaymentsPage ────────────────────────────────────────────────────────

/**
 * Used both as a standalone page (/researcher/payments) and embedded inside
 * the Payments tab of FieldworkMonitoring. When `embedded` is true, the
 * standalone title row is hidden since the tab bar already provides context.
 */
export function PaymentsPage({
  data,
  embedded = false,
}: {
  data: PaymentsPageData;
  embedded?: boolean;
}) {
  const [filter, setFilter] = useState<TxFilter>("all");
  const visible = filterTx(data.transactions, filter);

  return (
    <div className={embedded ? "" : "mx-auto w-full max-w-[1200px]"}>
      {/* Title row — only shown on the standalone page */}
      {!embedded && (
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-[clamp(26px,4vw,34px)] font-extrabold text-[color:var(--color-text-primary)]">
              Payments
            </h1>
            <p className={`mt-1 text-[15px] ${grayText}`}>
              Everything you have paid, and where it went.
            </p>
          </div>
          <button
            type="button"
            className="inline-flex shrink-0 items-center gap-2 rounded-[var(--radius-md)] border border-[color:var(--color-primary)] px-4 py-2.5 text-[13px] font-bold text-[color:var(--color-primary)] hover:bg-[color:var(--color-bg-selected)]"
          >
            <DownloadIcon size={14} />
            Download statement
          </button>
        </div>
      )}

      {/* Stat cards */}
      <div className={`grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 ${embedded ? "" : "mt-6"}`}>
        <StatCard
          label="Paid in"
          value={data.stats.paidIn.value}
          caption={data.stats.paidIn.caption}
        />
        <StatCard
          label="Paid to enumerators"
          value={data.stats.paidToEnumerators.value}
          caption={data.stats.paidToEnumerators.caption}
        />
        <StatCard
          label="Waiting for your approval"
          value={data.stats.waitingApproval.value}
          caption={data.stats.waitingApproval.caption}
        />
        <StatCard
          label="Service fees"
          value={data.stats.serviceFees.value}
          caption={data.stats.serviceFees.caption}
        />
      </div>

      {/* Main two-column layout */}
      <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.9fr)_minmax(260px,1fr)]">
        {/* Left: filter + table */}
        <div className="flex flex-col gap-4">
          {/* Filter pills */}
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => {
              const on = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`inline-flex h-9 items-center rounded-full px-4 text-[13px] font-bold transition-colors ${
                    on
                      ? "bg-[color:var(--color-primary)] text-white"
                      : "border border-[color:var(--color-border-default)] bg-white text-[color:var(--color-text-body)] hover:border-[color:var(--color-primary)] hover:text-[color:var(--color-primary)]"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          {/* Desktop table */}
          <div className={`${card} hidden overflow-hidden sm:block`}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[580px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[color:var(--color-border)] bg-[color:var(--color-bg-subtle)]">
                    {["Date", "What", "Reference", "Amount", "Status"].map(
                      (col) => (
                        <th
                          key={col}
                          scope="col"
                          className="px-4 py-2.5 text-[12px] font-bold uppercase tracking-wide text-[color:var(--color-text-secondary)] sm:px-5"
                        >
                          {col}
                        </th>
                      ),
                    )}
                  </tr>
                </thead>
                <tbody>
                  {visible.map((tx) => (
                    <TxRow key={tx.id} tx={tx} />
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile stacked cards */}
          <ul className="flex flex-col gap-3 sm:hidden">
            {visible.map((tx) => (
              <TxCard key={tx.id} tx={tx} />
            ))}
          </ul>
        </div>

        {/* Right: finance summary */}
        <FinanceSummary
          summary={data.projectSummary}
          projectOptions={data.projectOptions}
        />
      </div>
    </div>
  );
}
