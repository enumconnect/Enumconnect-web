"use client";

import { useEffect, useRef, useState } from "react";
import { Icon, grayText, labelCls } from "@/features/projects/components/WizardParts";

export function LgaFilter({
  state,
  all,
  selected,
  counts,
  sites,
  nearby,
  total,
  onSelected,
  onNearby,
}: {
  state: string;
  all: readonly string[];
  selected: string[];
  counts: Record<string, number>;
  sites: string[];
  nearby: boolean;
  total: number;
  onSelected: (lgas: string[]) => void;
  onNearby: (value: boolean) => void;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const away = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", away);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", away);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  const sorted = [...all].sort((a, b) => (counts[b] ?? 0) - (counts[a] ?? 0) || a.localeCompare(b));
  const filtered = sorted.filter((l) => l.toLowerCase().includes(query.trim().toLowerCase()));
  const visible = showAll || query ? filtered : filtered.slice(0, 8);
  const toggle = (l: string) => onSelected(selected.includes(l) ? selected.filter((x) => x !== l) : [...selected, l]);
  const summary = !state ? "Select a state first" : selected.length > 0 ? selected.join(", ") : `All LGAs in ${state}`;

  return (
    <div ref={ref} className="relative flex flex-col gap-2">
      <span className={labelCls}>LGA</span>
      <button
        type="button"
        disabled={!state}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex h-11 w-full items-center justify-between gap-2 rounded-[var(--radius-md)] border border-[color:var(--color-border-default)] bg-[color:var(--color-bg-surface)] px-3 text-left text-sm disabled:opacity-60"
      >
        <span className="truncate">{summary}</span>
        <Icon>
          <path d="M5.5 8l4.5 4.5L14.5 8" />
        </Icon>
      </button>
      {open ? (
        <div className="absolute top-full left-0 z-30 mt-1 w-full max-w-[300px] rounded-xl border border-[color:var(--color-border-default)] bg-[color:var(--color-bg-surface)] p-3 shadow-lg">
          <input
            aria-label={`Search LGAs in ${state}`}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search LGAs in ${state}`}
            className="h-9 w-full rounded-[var(--radius-md)] border border-[color:var(--color-border-default)] px-3 text-xs outline-none"
          />
          <p className={`mt-2 text-xs leading-4 ${grayText}`}>
            {all.length} LGAs in {state} · tick one or more
          </p>
          <ul className="mt-1 max-h-56 overflow-auto">
            {visible.map((l) => (
              <li key={l}>
                <label className="flex cursor-pointer items-center gap-2 py-1.5 text-xs leading-4">
                  <input
                    type="checkbox"
                    checked={selected.includes(l)}
                    onChange={() => toggle(l)}
                    className="size-4 accent-[color:var(--color-primary)]"
                  />
                  <span className="flex-1 text-[color:var(--color-text-primary)]">{l}</span>
                  {sites.includes(l) ? <span className="text-[10px] font-semibold text-[color:var(--color-text-link)]">Your site</span> : null}
                  <span className={`w-5 text-right ${grayText}`}>{counts[l] ?? 0}</span>
                </label>
              </li>
            ))}
          </ul>
          {!showAll && !query && filtered.length > 8 ? (
            <button type="button" onClick={() => setShowAll(true)} className="mt-1 text-xs leading-4 font-bold text-[color:var(--color-text-link)]">
              Show all {all.length} LGAs
            </button>
          ) : null}
          <div className="mt-2 border-t border-[color:var(--color-border)] pt-2">
            <label className="flex cursor-pointer items-center gap-2 text-xs leading-4 text-[color:var(--color-text-body)]">
              <input
                type="checkbox"
                checked={nearby}
                onChange={(e) => onNearby(e.target.checked)}
                className="size-4 accent-[color:var(--color-primary)]"
              />
              Include nearby LGAs (within 15 km)
            </label>
            <p className={`mt-1 text-[11px] leading-4 ${grayText}`}>Leave all unticked to see everyone in {state}.</p>
          </div>
          <div className="mt-3 flex items-center justify-between">
            <button type="button" onClick={() => onSelected([])} className="text-xs leading-4 font-bold text-[color:var(--color-text-link)]">
              Clear
            </button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="h-8 rounded-[var(--radius-md)] bg-[color:var(--color-primary)] px-3 text-xs font-bold text-white"
            >
              Show {total} enumerator{total === 1 ? "" : "s"}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}