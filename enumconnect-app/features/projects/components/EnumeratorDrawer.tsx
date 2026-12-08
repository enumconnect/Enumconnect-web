"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { MessageIcon, StarIcon, VerifiedIcon, XIcon } from "@/components/ui/Icons";
import { grayText } from "@/features/projects/components/WizardParts";
import type { EnumeratorDrawerData } from "@/features/projects/types/fieldworkMonitoring";

type Props = {
  open: boolean;
  data: EnumeratorDrawerData | null;
  onClose: () => void;
};

/** Mini progress bar — reuses the same colour logic as the enumerator table */
function DrawerProgressBar({
  pct,
  accent,
}: {
  pct: number;
  accent: "trust" | "warn";
}) {
  const fill =
    accent === "trust"
      ? "bg-[color:var(--color-control-trust)]"
      : "bg-[color:var(--color-amber)]";
  return (
    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[color:var(--color-bg-subtle)]">
      <div
        className={`h-full rounded-full transition-all ${fill}`}
        style={{ width: `${Math.min(100, Math.max(0, pct))}%` }}
      />
    </div>
  );
}

function MetaRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 py-2 text-[13px]">
      <span className={grayText}>{label}</span>
      <span className="text-right font-semibold text-[color:var(--color-text-body)]">
        {value}
      </span>
    </div>
  );
}

export function EnumeratorDrawer({ open, data, onClose }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);

  /* Close on Escape */
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  /* Trap focus — simple: move focus into panel when it opens */
  useEffect(() => {
    if (open) {
      requestAnimationFrame(() => {
        panelRef.current
          ?.querySelector<HTMLElement>("button, [href], [tabindex]")
          ?.focus();
      });
    }
  }, [open]);

  return (
    <>
      {/* Backdrop */}
      {open && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-40 bg-black/30"
          onClick={onClose}
        />
      )}

      {/* Slide-in panel */}
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={data ? `Enumerator progress — ${data.name}` : "Enumerator progress"}
        className={`fixed inset-y-0 right-0 z-50 flex w-full max-w-[420px] flex-col overflow-y-auto bg-white shadow-[−8px_0_32px_rgba(0,0,0,0.12)] transition-transform duration-300 ease-in-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {!data ? null : (
          <>
            {/* Header */}
            <div className="flex items-center justify-between gap-4 border-b border-[color:var(--color-border)] px-5 py-4">
              <span className="text-[14px] font-bold text-[color:var(--color-text-primary)]">
                Enumerator progress
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close drawer"
                className={`${grayText} hover:text-[color:var(--color-primary)]`}
              >
                <XIcon size={20} />
              </button>
            </div>

            <div className="flex flex-col gap-5 p-5">
              {/* Identity */}
              <div className="flex items-center gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[color:var(--color-control-trust)] text-[15px] font-bold text-white">
                  {data.initials}
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[16px] font-extrabold text-[color:var(--color-text-primary)]">
                      {data.name}
                    </span>
                    {data.isVerified && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[color:var(--color-banner-bg)] px-2 py-0.5 text-[11px] font-bold text-[color:var(--color-banner-text)]">
                        <VerifiedIcon size={11} />
                        Verified
                      </span>
                    )}
                  </div>
                  <p className={`mt-0.5 flex items-center gap-2 text-[13px] ${grayText}`}>
                    {data.meta}
                    <span className="inline-flex items-center gap-0.5 text-[color:var(--color-amber)]">
                      <StarIcon size={12} className="text-[color:var(--color-amber)]" />
                      <span className="font-semibold text-[color:var(--color-text-body)]">
                        {data.rating}
                      </span>
                    </span>
                  </p>
                </div>
              </div>

              {/* Progress card */}
              <div
                className={`rounded-[12px] border p-4 ${
                  data.progressAccent === "warn"
                    ? "border-[#f5d78e] bg-[#fffbf0]"
                    : "border-[color:var(--color-border)] bg-[color:var(--color-bg-subtle)]"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[22px] font-extrabold text-[color:var(--color-text-primary)]">
                    {data.progress}
                  </span>
                  {data.progressAccent === "warn" && (
                    <span className="rounded-md bg-[#f5d78e] px-2 py-0.5 text-[11px] font-bold text-[#7a4f00]">
                      {data.progressLabel}
                    </span>
                  )}
                </div>
                <DrawerProgressBar pct={data.progressPct} accent={data.progressAccent} />
                <p className={`mt-2 text-[12px] leading-5 ${grayText}`}>
                  {data.progressNote}
                </p>
              </div>

              {/* Day by day */}
              <div>
                <h3 className="text-[14px] font-bold text-[color:var(--color-text-primary)]">
                  Day by day
                </h3>
                <ul className="mt-2 flex flex-col divide-y divide-[color:var(--color-border)]">
                  {data.days.map((d, i) => (
                    <li key={i} className="flex items-start justify-between gap-4 py-2.5">
                      <div>
                        <p
                          className={`text-[13px] font-bold ${
                            d.isToday
                              ? "text-[color:var(--color-primary)]"
                              : "text-[color:var(--color-text-primary)]"
                          }`}
                        >
                          {d.label}
                          {d.isToday && (
                            <span className={`ml-1 font-normal ${grayText}`}>(today)</span>
                          )}
                        </p>
                        <p className={`text-[12px] ${grayText}`}>Areas: {d.areas}</p>
                      </div>
                      <span className="shrink-0 text-[13px] font-semibold text-[color:var(--color-text-body)]">
                        {d.count}
                        {d.isToday ? " so far" : ""}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Meta rows */}
              <div className="divide-y divide-[color:var(--color-border)] rounded-[10px] border border-[color:var(--color-border)] px-4">
                <MetaRow label="Last sync" value={data.lastSync} />
                <MetaRow label="Average time per household" value={data.avgTimePerHousehold} />
                <MetaRow label="Flagged responses" value={data.flaggedResponses} />
              </div>

              {/* Late-sync note */}
              {data.lateNote && (
                <p className="rounded-[10px] bg-[color:var(--color-bg-subtle)] px-4 py-3 text-[13px] leading-5 text-[color:var(--color-text-body)]">
                  {data.lateNote}
                </p>
              )}

              {/* Actions */}
              <div className="flex flex-col gap-3">
                <Link
                  href={data.messageHref}
                  className="flex h-11 items-center justify-center gap-2 rounded-[10px] bg-[color:var(--color-primary)] text-[14px] font-bold text-white hover:bg-[#17179b]"
                >
                  <MessageIcon size={16} />
                  Send {data.name.split(" ")[0]} a message
                </Link>
                <button
                  type="button"
                  className="flex h-11 items-center justify-center gap-2 rounded-[10px] border border-[color:var(--color-primary)] text-[14px] font-bold text-[color:var(--color-primary)] hover:bg-[color:var(--color-bg-selected)]"
                >
                  Ask the EnumConnect team for help
                </button>
                <p className={`text-center text-[12px] ${grayText}`}>
                  Messages stay inside EnumConnect. Phone numbers and emails aren't shared.
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}
