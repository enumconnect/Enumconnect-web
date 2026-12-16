"use client";

/**
 * Shared base modal for Screens 4 (Ask for correction) and 5 (Reject).
 * Both have identical structure: heading, description, radio options, note
 * textarea, amber "What happens next" box, and Cancel + Confirm buttons.
 *
 * CorrectionModal and RejectModal wrap this with their own props.
 */

import { useEffect, useRef, useState } from "react";
import { XIcon } from "@/components/ui/Icons";
import type { ActionModalData } from "@/features/projects/types/fieldworkMonitoring";

type Props = {
  open: boolean;
  data: ActionModalData;
  onClose: () => void;
  /** TODO: connect API — called with selected reason + note when confirmed */
  onConfirm: (reason: string, note: string) => void;
};

export function RadioOptionModal({ open, data, onClose, onConfirm }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState(data.options[0]?.id ?? "");
  const [note, setNote] = useState(data.defaultNote);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      // Reset state each time the modal opens
      setSelected(data.options[0]?.id ?? "");
      setNote(data.defaultNote);
    }
    if (!open && dialog.open) dialog.close();
  }, [open, data.options, data.defaultNote]);

  function handleConfirm() {
    const label =
      data.options.find((o) => o.id === selected)?.label ?? selected;
    onConfirm(label, note);
  }

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      aria-labelledby="radio-modal-title"
      className="m-auto w-[min(calc(100%-32px),520px)] rounded-[20px] bg-white p-0 shadow-[0_20px_60px_rgba(0,0,0,0.18)] backdrop:bg-black/40"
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
          id="radio-modal-title"
          className="pr-8 text-[20px] font-extrabold leading-tight text-[color:var(--color-text-primary)] sm:text-[22px]"
        >
          {data.title}
        </h2>

        {/* Description */}
        <p className="mt-2 text-[14px] leading-6 text-[color:var(--color-text-body)]">
          {data.description}
        </p>

        {/* Radio options */}
        <fieldset className="mt-5 border-0 p-0">
          <legend className="text-[14px] font-bold text-[color:var(--color-text-primary)]">
            {data.radioLabel}
          </legend>
          <div className="mt-3 flex flex-col gap-2">
            {data.options.map((opt) => {
              const on = selected === opt.id;
              return (
                <label
                  key={opt.id}
                  className={`flex cursor-pointer items-center gap-3 rounded-[10px] border px-4 py-3 text-[14px] text-[color:var(--color-text-body)] transition-colors ${
                    on
                      ? "border-[color:var(--color-primary)] bg-[color:var(--color-bg-selected)] font-semibold text-[color:var(--color-primary)]"
                      : "border-[color:var(--color-border-subtle)] hover:border-[color:var(--color-border-default)]"
                  }`}
                >
                  <input
                    type="radio"
                    name="radio-modal-option"
                    value={opt.id}
                    checked={on}
                    onChange={() => setSelected(opt.id)}
                    className="size-4 accent-[color:var(--color-primary)]"
                  />
                  {opt.label}
                </label>
              );
            })}
          </div>
        </fieldset>

        {/* Note textarea */}
        <label className="mt-5 block">
          <span className="text-[14px] font-bold text-[color:var(--color-text-primary)]">
            {data.noteLabel}
          </span>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={3}
            maxLength={600}
            className="mt-2 w-full resize-y rounded-[10px] border border-[color:var(--color-border-focus)] bg-white p-3 text-[14px] leading-5 text-[color:var(--color-text-primary)] outline-none focus:ring-1 focus:ring-[color:var(--color-border-focus)]"
          />
        </label>

        {/* What happens next — amber info box */}
        <div className="mt-4 rounded-[10px] border border-[#f5d78e] bg-[#fffbf0] px-4 py-3">
          <p className="text-[13px] font-bold text-[color:var(--color-text-primary)]">
            {data.whatsNextTitle}
          </p>
          <p className="mt-1 text-[13px] leading-5 text-[color:var(--color-text-body)]">
            {data.whatsNextBody}
          </p>
        </div>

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
            onClick={handleConfirm}
            className="inline-flex h-11 items-center justify-center rounded-[10px] bg-[color:var(--color-primary)] px-6 text-[14px] font-bold text-white hover:bg-[#17179b]"
          >
            {data.confirmLabel}
          </button>
        </div>
      </div>
    </dialog>
  );
}
