"use client";

import { useEffect, useRef } from "react";
import { XIcon } from "@/components/ui/Icons";
import type { ApproveModalData } from "@/features/projects/types/fieldworkMonitoring";

type Props = {
  open: boolean;
  data: ApproveModalData;
  /** selectedCount can differ from data.responsesApproved when rows are unticked */
  selectedCount: number;
  payPerResponse: number;
  onClose: () => void;
  /** TODO: connect API — called when researcher confirms approval */
  onConfirm: () => void;
};

function fmt(n: number) {
  return `₦${n.toLocaleString("en-NG")}`;
}

export function ApproveModal({
  open,
  data,
  selectedCount,
  payPerResponse,
  onClose,
  onConfirm,
}: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const payAmount = selectedCount * payPerResponse;
  const firstName = data.enumeratorName.split(" ")[0];

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      aria-labelledby="approve-modal-title"
      className="m-auto w-[min(calc(100%-32px),480px)] rounded-[20px] bg-white p-0 shadow-[0_20px_60px_rgba(0,0,0,0.18)] backdrop:bg-black/40"
    >
      <div className="relative p-6 sm:p-8">
        {/* Close */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-5 top-5 text-[#424242] hover:text-[color:var(--color-primary)]"
        >
          <XIcon size={20} />
        </button>

        {/* Title */}
        <h2
          id="approve-modal-title"
          className="pr-8 text-[20px] font-extrabold leading-tight text-[color:var(--color-text-primary)] sm:text-[22px]"
        >
          Approve {firstName}&apos;s work?
        </h2>

        {/* Summary box */}
        <div className="mt-5 divide-y divide-[color:var(--color-border)] rounded-[12px] border border-[color:var(--color-border)]">
          <div className="flex items-center justify-between gap-4 px-4 py-3">
            <span className="text-[14px] text-[color:var(--color-text-body)]">
              Responses approved
            </span>
            <span className="text-[14px] font-bold text-[color:var(--color-text-primary)]">
              {selectedCount} of {data.totalResponses}
            </span>
          </div>
          <div className="flex items-center justify-between gap-4 px-4 py-3">
            <span className="text-[14px] text-[color:var(--color-text-body)]">
              Paid to {firstName}
            </span>
            <span className="text-[14px] font-bold text-[color:var(--color-text-primary)]">
              {fmt(payAmount)}
            </span>
          </div>
          <div className="flex items-center justify-between gap-4 px-4 py-3">
            <span className="text-[14px] text-[color:var(--color-text-body)]">
              Paid to
            </span>
            <span className="text-[14px] font-bold text-[color:var(--color-text-primary)]">
              {data.paidTo}
            </span>
          </div>
        </div>

        {/* Lilac info note */}
        <div className="mt-4 rounded-[10px] bg-[#f1f1ff] px-4 py-3 text-[13px] leading-5 text-[color:var(--color-primary)]">
          Funds come from your project balance, including our 10% service fee.
          No extra payment is needed.
        </div>

        {/* Body text */}
        <p className="mt-4 text-[14px] leading-6 text-[color:var(--color-text-body)]">
          Approval sends payment and can&apos;t be undone. {firstName} will be
          notified, and you can rate her work next.
        </p>

        {/* Actions */}
        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-11 items-center justify-center rounded-[10px] px-6 text-[14px] font-bold text-[color:var(--color-primary)] hover:underline"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="inline-flex h-11 items-center justify-center rounded-[10px] bg-[color:var(--color-primary)] px-6 text-[14px] font-bold text-white hover:bg-[#17179b]"
          >
            Approve and pay {fmt(payAmount)}
          </button>
        </div>
      </div>
    </dialog>
  );
}
