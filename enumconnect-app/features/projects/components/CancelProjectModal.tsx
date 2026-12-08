"use client";

import { useEffect, useRef, useState } from "react";
import { XIcon } from "@/components/ui/Icons";

type Props = {
  open: boolean;
  projectTitle: string;
  /** e.g. "128 responses are in" — injected so the warning text matches reality */
  responsesIn: number;
  onClose: () => void;
  /** TODO: connect API — called with the selected reason + note when confirmed */
  onConfirm: (reason: string, note: string) => void;
};

const REASONS = [
  "My study plans changed",
  "I can't continue to fund it",
  "A problem with the team",
  "Something else",
];

export function CancelProjectModal({
  open,
  projectTitle,
  responsesIn,
  onClose,
  onConfirm,
}: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [reason, setReason] = useState(REASONS[0]);
  const [note, setNote] = useState("");

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      setReason(REASONS[0]);
      setNote("");
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  function handleConfirm() {
    // TODO: connect API — pass reason and note to your cancellation endpoint
    onConfirm(reason, note);
  }

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      aria-labelledby="cancel-modal-title"
      className="m-auto w-[min(calc(100%-32px),560px)] rounded-[20px] bg-white p-0 shadow-[0_20px_60px_rgba(0,0,0,0.18)] backdrop:bg-black/40"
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
          id="cancel-modal-title"
          className="pr-8 text-[20px] font-extrabold leading-tight text-[color:var(--color-text-primary)] sm:text-[22px]"
        >
          Cancel {projectTitle}?
        </h2>
        <p className="mt-2 text-[14px] leading-6 text-[color:var(--color-text-body)]">
          Fieldwork has started and {responsesIn} responses are in. Cancelling
          stops new work and ends every field pass for this project today.
        </p>

        {/* Reason */}
        <fieldset className="mt-5 border-0 p-0">
          <legend className="text-[14px] font-bold text-[color:var(--color-text-primary)]">
            Why are you cancelling?
          </legend>
          <div className="mt-3 flex flex-col gap-2">
            {REASONS.map((r) => {
              const on = reason === r;
              return (
                <label
                  key={r}
                  className={`flex cursor-pointer items-center gap-3 rounded-[10px] border px-4 py-3 text-[14px] text-[color:var(--color-text-body)] transition-colors ${
                    on
                      ? "border-[color:var(--color-primary)] bg-[color:var(--color-bg-selected)] font-semibold text-[color:var(--color-primary)]"
                      : "border-[color:var(--color-border-subtle)] hover:border-[color:var(--color-border-default)]"
                  }`}
                >
                  <input
                    type="radio"
                    name="cancel-reason"
                    value={r}
                    checked={on}
                    onChange={() => setReason(r)}
                    className="size-4 accent-[color:var(--color-primary)]"
                  />
                  {r}
                </label>
              );
            })}
          </div>
        </fieldset>

        {/* Optional note */}
        <label className="mt-5 block">
          <span className="text-[14px] font-bold text-[color:var(--color-text-primary)]">
            Anything we should know?{" "}
            <span className="font-normal text-[color:var(--color-text-secondary)]">
              (optional)
            </span>
          </span>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={3}
            maxLength={500}
            className="mt-2 w-full resize-y rounded-[10px] border border-[color:var(--color-border-default)] bg-white p-3 text-[14px] leading-5 text-[color:var(--color-text-primary)] outline-none focus:border-[color:var(--color-primary)] focus:ring-1 focus:ring-[color:var(--color-primary)]"
          />
        </label>

        {/* Money info */}
        <div className="mt-4 rounded-[10px] border border-[color:var(--color-border-subtle)] bg-[color:var(--color-bg-subtle)] px-4 py-3 text-[13px] leading-5 text-[color:var(--color-text-body)]">
          <p className="font-bold text-[color:var(--color-text-primary)]">
            What happens to the money
          </p>
          <p className="mt-1">
            Responses already submitted are still reviewed and approved work is
            paid. Unused funds are refunded under the cancellation policy. You
            see the exact amount before anything is refunded.
          </p>
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-11 items-center justify-center rounded-[10px] px-6 text-[14px] font-bold text-[color:var(--color-primary)] hover:underline"
          >
            Keep project
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            className="inline-flex h-11 items-center justify-center rounded-[10px] bg-[color:var(--color-primary)] px-6 text-[14px] font-bold text-white hover:bg-[#17179b]"
          >
            Cancel project
          </button>
        </div>
      </div>
    </dialog>
  );
}
