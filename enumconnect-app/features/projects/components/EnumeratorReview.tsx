"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeftIcon, CheckIcon, ExternalLinkIcon, OpenIcon } from "@/components/ui/Icons";
import { card, grayText } from "@/features/projects/components/WizardParts";
import type {
  EnumeratorReviewData,
  ResponseCheckStatus,
  ResponseRow,
} from "@/features/projects/types/fieldworkMonitoring";
import { ApproveModal } from "./ApproveModal";
import { CorrectionModal } from "./CorrectionModal";
import { RejectModal } from "./RejectModal";

// ─── Shared style primitives ───────────────────────────────────────────────────

const chip = "rounded-md px-2 py-0.5 text-[11px] leading-4 font-semibold";

// ─── Check-status cell ─────────────────────────────────────────────────────────

function CheckCell({ status }: { status: ResponseCheckStatus }) {
  if (status === "flag_checked") {
    return (
      <span className={`${chip} bg-[#fff3e0] text-[#b45309]`}>
        Flag checked
      </span>
    );
  }
  if (status === "rejected") {
    return (
      <span className={`${chip} bg-[#fdecec] text-[#c62828]`}>Rejected</span>
    );
  }
  // "pass" — green tick
  return (
    <span className="inline-flex size-5 items-center justify-center rounded-full bg-[color:var(--color-control-trust)] text-white">
      <CheckIcon size={11} />
    </span>
  );
}

// ─── Filter pill ───────────────────────────────────────────────────────────────

type FilterId = "all" | "flagged" | "rejected";

function FilterPill({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex h-9 items-center rounded-full px-4 text-[13px] font-bold transition-colors ${
        active
          ? "bg-[color:var(--color-primary)] text-white"
          : "border border-[color:var(--color-border-default)] bg-white text-[color:var(--color-text-body)] hover:border-[color:var(--color-primary)] hover:text-[color:var(--color-primary)]"
      }`}
    >
      {children}
    </button>
  );
}

// ─── Desktop table row ────────────────────────────────────────────────────────

function ResponseTableRow({
  row,
  checked,
  onToggle,
}: {
  row: ResponseRow;
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <tr className="border-t border-[color:var(--color-border)] transition-colors hover:bg-[color:var(--color-bg-subtle)]">
      {/* Checkbox */}
      <td className="w-10 px-4 py-3 sm:px-5">
        <input
          type="checkbox"
          checked={checked}
          onChange={onToggle}
          aria-label={`Select Household ${row.householdNumber}`}
          className="size-4 accent-[color:var(--color-primary)]"
        />
      </td>
      {/* Household */}
      <td className="px-4 py-3 text-[14px] font-bold text-[color:var(--color-text-primary)] sm:px-5">
        Household {row.householdNumber}
      </td>
      {/* Area */}
      <td className={`px-4 py-3 text-[13px] sm:px-5 ${grayText}`}>
        {row.area}
      </td>
      {/* Time taken */}
      <td className={`whitespace-nowrap px-4 py-3 text-[13px] sm:px-5 ${grayText}`}>
        {row.timeTaken}
      </td>
      {/* Checks */}
      <td className="px-4 py-3 sm:px-5">
        <CheckCell status={row.checkStatus} />
      </td>
      {/* Open link */}
      <td className="px-4 py-3 text-right sm:px-5">
        <Link
          href="#" // TODO: connect API — link to individual response detail
          className="inline-flex items-center gap-1 text-[13px] font-bold text-[color:var(--color-text-link)] hover:underline"
        >
          Open
          <OpenIcon size={12} />
        </Link>
      </td>
    </tr>
  );
}

// ─── Mobile stacked card ──────────────────────────────────────────────────────

function ResponseCard({
  row,
  checked,
  onToggle,
}: {
  row: ResponseRow;
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <li className={`${card} p-4`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={checked}
            onChange={onToggle}
            aria-label={`Select Household ${row.householdNumber}`}
            className="size-4 shrink-0 accent-[color:var(--color-primary)]"
          />
          <div>
            <p className="text-[14px] font-bold text-[color:var(--color-text-primary)]">
              Household {row.householdNumber}
            </p>
            <p className={`text-[12px] ${grayText}`}>{row.area}</p>
          </div>
        </div>
        <CheckCell status={row.checkStatus} />
      </div>
      <div className="mt-3 flex items-center justify-between border-t border-[color:var(--color-border)] pt-3">
        <span className={`text-[12px] ${grayText}`}>{row.timeTaken}</span>
        <Link
          href="#"
          className="text-[13px] font-bold text-[color:var(--color-text-link)] hover:underline"
        >
          Open
        </Link>
      </div>
    </li>
  );
}

// ─── Decision panel ────────────────────────────────────────────────────────────

function DecisionPanel({
  total,
  selected,
  payPerResponse,
  onApprove,
  onCorrection,
  onReject,
}: {
  total: number;
  selected: number;
  payPerResponse: number;
  onApprove: () => void;
  onCorrection: () => void;
  onReject: () => void;
}) {
  const pay = selected * payPerResponse;

  return (
    <section className={`${card} p-5`}>
      <h2 className="text-[17px] font-extrabold text-[color:var(--color-text-primary)]">
        Your decision
      </h2>

      <dl className="mt-4 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-4">
          <dt className={`text-[14px] ${grayText}`}>Responses</dt>
          <dd className="text-[14px] font-bold text-[color:var(--color-text-primary)]">
            {total} of {total}
          </dd>
        </div>
        <div className="flex items-center justify-between gap-4">
          <dt className={`text-[14px] ${grayText}`}>Selected to approve</dt>
          <dd className="text-[14px] font-bold text-[color:var(--color-text-primary)]">
            {selected}
          </dd>
        </div>
        <div className="flex items-center justify-between gap-4">
          <dt className={`text-[14px] ${grayText}`}>Pay on approval</dt>
          <dd className="text-[14px] font-bold text-[color:var(--color-text-primary)]">
            ₦{pay.toLocaleString("en-NG")}
          </dd>
        </div>
      </dl>

      {/* Primary: Approve */}
      <button
        type="button"
        onClick={onApprove}
        disabled={selected === 0}
        className="mt-5 flex h-12 w-full items-center justify-center rounded-[10px] bg-[color:var(--color-primary)] text-[14px] font-bold text-white hover:bg-[#17179b] disabled:opacity-40"
      >
        Approve {selected} response{selected !== 1 ? "s" : ""}
      </button>

      {/* Outlined: Ask for a correction */}
      <button
        type="button"
        onClick={onCorrection}
        className="mt-3 flex h-12 w-full items-center justify-center rounded-[10px] border border-[color:var(--color-primary)] text-[14px] font-bold text-[color:var(--color-primary)] hover:bg-[color:var(--color-bg-selected)]"
      >
        Ask for a correction
      </button>

      {/* Text link: Reject selected */}
      <button
        type="button"
        onClick={onReject}
        className="mt-3 w-full text-center text-[14px] font-bold text-[color:var(--color-primary)] hover:underline"
      >
        Reject selected
      </button>

      <p className={`mt-4 text-[12px] leading-5 ${grayText}`}>
        To correct or reject one response, untick others or open it. You'll add
        a note next.
      </p>
    </section>
  );
}

// ─── Flag-checked note card ────────────────────────────────────────────────────

function FlagCheckedCard({
  householdLabel,
  reply,
  conversationHref,
}: {
  householdLabel: string;
  reply: string;
  conversationHref: string;
}) {
  return (
    <aside className="rounded-[12px] border border-[#f5d78e] bg-[#fffbf0] p-4">
      <p className="text-[13px] font-bold text-[color:var(--color-text-primary)]">
        Flag checked: {householdLabel}
      </p>
      <p className="mt-1.5 text-[13px] leading-5 text-[color:var(--color-text-body)]">
        {reply}
      </p>
      <Link
        href={conversationHref}
        className="mt-2 inline-flex items-center gap-1 text-[13px] font-bold text-[color:var(--color-text-link)] hover:underline"
      >
        See the conversation
        <ExternalLinkIcon size={12} />
      </Link>
    </aside>
  );
}

// ─── Status badge (header) ────────────────────────────────────────────────────

function StatusBadge({ label }: { label: string }) {
  const cls =
    label === "Ready to review"
      ? "bg-[#e3f2ff] text-[#1d5fbf]"
      : label === "Approved"
        ? "bg-[color:var(--color-banner-bg)] text-[color:var(--color-banner-text)]"
        : label === "Sent back"
          ? "bg-[#fff3e0] text-[#b45309]"
          : "bg-[color:var(--color-bg-subtle)] text-[color:var(--color-text-secondary)]";
  return <span className={`${chip} ${cls}`}>{label}</span>;
}

// ─── Root EnumeratorReview ─────────────────────────────────────────────────────

const SHOW_INITIAL = 6;

export function EnumeratorReview({ data }: { data: EnumeratorReviewData }) {
  // All responses ticked by default
  const [checked, setChecked] = useState<Set<string>>(
    () => new Set(data.responses.map((r) => r.id)),
  );
  const [filter, setFilter] = useState<FilterId>("all");
  const [expanded, setExpanded] = useState(false);
  const [approveOpen, setApproveOpen] = useState(false);
  const [correctionOpen, setCorrectionOpen] = useState(false);
  const [rejectOpen, setRejectOpen] = useState(false);

  function toggleRow(id: string) {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function toggleAll() {
    const visible = filteredRows.map((r) => r.id);
    const allOn = visible.every((id) => checked.has(id));
    setChecked((prev) => {
      const next = new Set(prev);
      if (allOn) visible.forEach((id) => next.delete(id));
      else visible.forEach((id) => next.add(id));
      return next;
    });
  }

  // Filtering
  const filteredRows: ResponseRow[] =
    filter === "flagged"
      ? data.responses.filter((r) => r.checkStatus === "flag_checked")
      : filter === "rejected"
        ? data.responses.filter((r) => r.checkStatus === "rejected")
        : data.responses;

  const flaggedCount = data.responses.filter(
    (r) => r.checkStatus === "flag_checked",
  ).length;
  const rejectedCount = data.responses.filter(
    (r) => r.checkStatus === "rejected",
  ).length;

  const visibleRows = expanded ? filteredRows : filteredRows.slice(0, SHOW_INITIAL);
  const selectedCount = checked.size;

  // The first flagCheckedNote, used in the flag card
  const flagNote = data.flagCheckedNotes[0];

  return (
    <>
      <div className="mx-auto w-full max-w-[1200px]">
        {/* Back link */}
        <Link
          href={data.backHref}
          className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[color:var(--color-text-link)] hover:underline"
        >
          <ArrowLeftIcon size={14} />
          Back to review
        </Link>

        {/* Header row */}
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[color:var(--color-control-trust)] text-[15px] font-bold text-white">
            {data.initials}
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-[clamp(22px,4vw,28px)] font-extrabold text-[color:var(--color-text-primary)]">
              {data.enumeratorName}&apos;s work
            </h1>
            <StatusBadge label={data.statusLabel} />
          </div>
        </div>
        <p className={`mt-1.5 text-[14px] ${grayText}`}>{data.meta}</p>

        {/* Two-column layout */}
        <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.9fr)_minmax(260px,1fr)]">
          {/* Left: responses card */}
          <section className={`${card} overflow-hidden`}>
            {/* Filter pills */}
            <div className="flex flex-wrap gap-2 p-4 sm:p-5">
              <FilterPill
                active={filter === "all"}
                onClick={() => setFilter("all")}
              >
                All {data.responses.length}
              </FilterPill>
              <FilterPill
                active={filter === "flagged"}
                onClick={() => setFilter("flagged")}
              >
                Checked flags {flaggedCount}
              </FilterPill>
              <FilterPill
                active={filter === "rejected"}
                onClick={() => setFilter("rejected")}
              >
                Rejected {rejectedCount}
              </FilterPill>
            </div>

            {/* Desktop table */}
            <div className="hidden overflow-x-auto sm:block">
              <table className="w-full min-w-[520px] border-collapse text-left">
                <thead>
                  <tr className="border-y border-[color:var(--color-border)] bg-[color:var(--color-bg-subtle)]">
                    {/* Select-all checkbox */}
                    <th scope="col" className="w-10 px-4 py-2.5 sm:px-5">
                      <input
                        type="checkbox"
                        checked={
                          filteredRows.length > 0 &&
                          filteredRows.every((r) => checked.has(r.id))
                        }
                        onChange={toggleAll}
                        aria-label="Select all"
                        className="size-4 accent-[color:var(--color-primary)]"
                      />
                    </th>
                    {["Household", "Area", "Time taken", "Checks", ""].map(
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
                  {visibleRows.map((row) => (
                    <ResponseTableRow
                      key={row.id}
                      row={row}
                      checked={checked.has(row.id)}
                      onToggle={() => toggleRow(row.id)}
                    />
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile stacked cards */}
            <ul className="flex flex-col gap-3 p-4 sm:hidden">
              {visibleRows.map((row) => (
                <ResponseCard
                  key={row.id}
                  row={row}
                  checked={checked.has(row.id)}
                  onToggle={() => toggleRow(row.id)}
                />
              ))}
            </ul>

            {/* Footer: show count + Show all */}
            <div className="flex items-center justify-between border-t border-[color:var(--color-border)] px-5 py-3">
              <span className={`text-[13px] ${grayText}`}>
                Showing {visibleRows.length} of {filteredRows.length}
              </span>
              {filteredRows.length > SHOW_INITIAL && (
                <button
                  type="button"
                  onClick={() => setExpanded((v) => !v)}
                  className="text-[13px] font-bold text-[color:var(--color-text-link)] hover:underline"
                >
                  {expanded ? "Show fewer" : "Show all"}
                </button>
              )}
            </div>
          </section>

          {/* Right column */}
          <div className="flex flex-col gap-4">
            <DecisionPanel
              total={data.responses.length}
              selected={selectedCount}
              payPerResponse={data.payPerResponse}
              onApprove={() => setApproveOpen(true)}
              onCorrection={() => setCorrectionOpen(true)}
              onReject={() => setRejectOpen(true)}
            />

            {/* Flag-checked notes */}
            {data.flagCheckedNotes.map((note, i) => (
              <FlagCheckedCard
                key={i}
                householdLabel={note.householdLabel}
                reply={note.reply}
                conversationHref={note.conversationHref}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ── Modals ── */}
      <ApproveModal
        open={approveOpen}
        data={{
          enumeratorName: data.enumeratorName,
          responsesApproved: selectedCount,
          totalResponses: data.responses.length,
          payAmount: selectedCount * data.payPerResponse,
          paidTo: "Bank account on file",
        }}
        selectedCount={selectedCount}
        payPerResponse={data.payPerResponse}
        onClose={() => setApproveOpen(false)}
        onConfirm={() => {
          // TODO: connect API — submit approval
          setApproveOpen(false);
        }}
      />

      <CorrectionModal
        open={correctionOpen}
        enumeratorFirstName={data.enumeratorName.split(" ")[0]}
        householdLabel={flagNote?.householdLabel ?? "this household"}
        onClose={() => setCorrectionOpen(false)}
        onConfirm={(_reason, _note) => {
          // TODO: connect API — submit correction request
          setCorrectionOpen(false);
        }}
      />

      <RejectModal
        open={rejectOpen}
        enumeratorFirstName={data.enumeratorName.split(" ")[0]}
        householdLabel={flagNote?.householdLabel ?? "this household"}
        onClose={() => setRejectOpen(false)}
        onConfirm={(_reason, _note) => {
          // TODO: connect API — submit rejection
          setRejectOpen(false);
        }}
      />
    </>
  );
}
