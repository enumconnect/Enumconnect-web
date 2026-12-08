"use client";

import Link from "next/link";
import { card, grayText } from "@/features/projects/components/WizardParts";
import type {
  DailyBar,
  EnumeratorDrawerData,
  EnumeratorProgressRow,
  NeedALookItem,
  ProgressStat,
  ProgressTabData,
} from "@/features/projects/types/fieldworkMonitoring";
import { EnumeratorDrawer } from "./EnumeratorDrawer";
import { useState } from "react";

// ─── Stat card ─────────────────────────────────────────────────────────────────

function ProgressStatCard({ stat }: { stat: ProgressStat }) {
  const valueColor =
    stat.accent === "trust"
      ? "text-[color:var(--color-control-trust)]"
      : stat.accent === "warn"
        ? "text-[color:var(--color-amber)]"
        : "text-[color:var(--color-text-primary)]";

  return (
    <div className={`${card} flex flex-col gap-1 p-5`}>
      <p className={`text-[13px] leading-4 ${grayText}`}>{stat.label}</p>
      <p className={`mt-1 text-[clamp(26px,4vw,34px)] font-extrabold leading-none ${valueColor}`}>
        {stat.value}
      </p>
      {stat.progressPct !== undefined && (
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[color:var(--color-tab-track)]">
          <div
            className="h-full rounded-full bg-[color:var(--color-control-trust)]"
            style={{ width: `${Math.min(100, stat.progressPct)}%` }}
          />
        </div>
      )}
      <p className={`mt-1 text-[12px] leading-4 ${grayText}`}>{stat.caption}</p>
    </div>
  );
}

// ─── Enumerator table row ──────────────────────────────────────────────────────

function EnumRow({
  row,
  onOpen,
}: {
  row: EnumeratorProgressRow;
  onOpen: () => void;
}) {
  const barFill =
    row.barAccent === "trust"
      ? "bg-[color:var(--color-control-trust)]"
      : "bg-[color:var(--color-amber)]";
  const statusCls =
    row.status === "behind"
      ? "bg-[#fff3e0] text-[#b45309]"
      : "bg-[color:var(--color-banner-bg)] text-[color:var(--color-banner-text)]";
  const statusLabel = row.status === "behind" ? "Behind" : "On track";

  return (
    <tr
      className="cursor-pointer border-t border-[color:var(--color-border)] transition-colors hover:bg-[color:var(--color-bg-subtle)]"
      onClick={onOpen}
    >
      {/* Enumerator */}
      <td className="px-4 py-3 sm:px-5">
        <div className="flex items-center gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[color:var(--color-control-trust)] text-[12px] font-bold text-white">
            {row.initials}
          </span>
          <div className="min-w-0">
            <p className="truncate text-[14px] font-bold text-[color:var(--color-text-primary)]">
              {row.name}
            </p>
            <p className={`truncate text-[12px] ${grayText}`}>{row.lga}</p>
          </div>
        </div>
      </td>

      {/* Done */}
      <td className="px-4 py-3 sm:px-5">
        <p className="text-[13px] font-bold text-[color:var(--color-text-primary)]">
          {row.done}
        </p>
        <div className="mt-1.5 h-1.5 w-24 overflow-hidden rounded-full bg-[color:var(--color-tab-track)]">
          <div
            className={`h-full rounded-full ${barFill}`}
            style={{ width: `${Math.min(100, row.donePct)}%` }}
          />
        </div>
      </td>

      {/* Today */}
      <td className={`px-4 py-3 text-[13px] font-semibold sm:px-5 ${grayText}`}>
        {row.today}
      </td>

      {/* Last sync */}
      <td className={`whitespace-nowrap px-4 py-3 text-[13px] sm:px-5 ${grayText}`}>
        {row.lastSync}
      </td>

      {/* Status */}
      <td className="px-4 py-3 sm:px-5">
        <span className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${statusCls}`}>
          {statusLabel}
        </span>
      </td>
    </tr>
  );
}

// ─── Mobile enumerator card ────────────────────────────────────────────────────

function EnumCard({
  row,
  onOpen,
}: {
  row: EnumeratorProgressRow;
  onOpen: () => void;
}) {
  const barFill =
    row.barAccent === "trust"
      ? "bg-[color:var(--color-control-trust)]"
      : "bg-[color:var(--color-amber)]";
  const statusCls =
    row.status === "behind"
      ? "bg-[#fff3e0] text-[#b45309]"
      : "bg-[color:var(--color-banner-bg)] text-[color:var(--color-banner-text)]";
  const statusLabel = row.status === "behind" ? "Behind" : "On track";

  return (
    <li
      className={`${card} cursor-pointer p-4`}
      onClick={onOpen}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[color:var(--color-control-trust)] text-[12px] font-bold text-white">
            {row.initials}
          </span>
          <div>
            <p className="text-[14px] font-bold text-[color:var(--color-text-primary)]">
              {row.name}
            </p>
            <p className={`text-[12px] ${grayText}`}>{row.lga}</p>
          </div>
        </div>
        <span className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${statusCls}`}>
          {statusLabel}
        </span>
      </div>
      <div className="mt-3">
        <p className="text-[13px] font-bold text-[color:var(--color-text-primary)]">
          {row.done}
        </p>
        <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[color:var(--color-tab-track)]">
          <div
            className={`h-full rounded-full ${barFill}`}
            style={{ width: `${Math.min(100, row.donePct)}%` }}
          />
        </div>
      </div>
      <dl className="mt-3 grid grid-cols-2 gap-2 border-t border-[color:var(--color-border)] pt-3 text-[12px]">
        <div>
          <dt className={grayText}>Today</dt>
          <dd className="font-semibold text-[color:var(--color-text-body)]">{row.today}</dd>
        </div>
        <div>
          <dt className={grayText}>Last sync</dt>
          <dd className="font-semibold text-[color:var(--color-text-body)]">{row.lastSync}</dd>
        </div>
      </dl>
    </li>
  );
}

// ─── Need a look panel ─────────────────────────────────────────────────────────

function NeedALookPanel({
  items,
  projectId,
}: {
  items: NeedALookItem[];
  projectId: string;
}) {
  return (
    <section className={`${card} p-5`}>
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-[16px] font-extrabold text-[color:var(--color-text-primary)]">
          Need a look
        </h2>
        <span className="grid size-6 place-items-center rounded-full bg-[#fff3e0] text-[12px] font-bold text-[#b45309]">
          {items.length}
        </span>
      </div>
      <ul className="mt-3 flex flex-col gap-2">
        {items.map((item) => (
          <li
            key={item.id}
            className="rounded-[10px] border border-[color:var(--color-border)] p-3"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[13px] font-bold text-[color:var(--color-text-primary)]">
                  {item.label}
                </p>
                <p className={`mt-0.5 text-[12px] leading-4 ${grayText}`}>
                  {item.reason}
                </p>
              </div>
              {/* TODO: link route — replace href when flagged-household route is wired */}
              <Link
                href={item.href}
                className="shrink-0 text-[13px] font-bold text-[color:var(--color-text-link)] hover:underline"
              >
                Review
              </Link>
            </div>
          </li>
        ))}
      </ul>
      <p className={`mt-3 text-[12px] leading-5 ${grayText}`}>
        These are automatic checks, not a finding of wrongdoing. A person looks
        at each one before anything changes.
      </p>
    </section>
  );
}

// ─── Households per day bar chart ──────────────────────────────────────────────

function DailyChart({
  bars,
  dailyTarget,
}: {
  bars: DailyBar[];
  dailyTarget: string;
}) {
  const maxValue = Math.max(...bars.map((b) => b.value ?? 0), 1);

  return (
    <section className={`${card} p-5`}>
      <h2 className="text-[16px] font-extrabold text-[color:var(--color-text-primary)]">
        Households per day
      </h2>
      <div className="mt-4 flex items-end justify-around gap-2" aria-label="Daily household chart">
        {bars.map((bar) => {
          const heightPct = bar.value !== null ? (bar.value / maxValue) * 100 : 0;
          const isEmpty = bar.value === null;
          return (
            <div key={bar.label} className="flex flex-1 flex-col items-center gap-1">
              {/* Value label */}
              <span
                className={`text-[11px] font-bold ${
                  isEmpty
                    ? "opacity-0"
                    : bar.isToday
                      ? "text-[color:var(--color-primary)]"
                      : "text-[color:var(--color-text-body)]"
                }`}
              >
                {bar.value ?? "–"}
              </span>
              {/* Bar */}
              <div className="relative w-full" style={{ height: 80 }}>
                {isEmpty ? (
                  <div className="absolute inset-x-0 bottom-0 flex h-5 items-center justify-center">
                    <span className={`text-[12px] ${grayText}`}>–</span>
                  </div>
                ) : (
                  <div
                    className={`absolute inset-x-0 bottom-0 rounded-t-[4px] ${
                      bar.isToday
                        ? "bg-[color:var(--color-primary)]"
                        : "bg-[color:var(--color-control-trust)]"
                    }`}
                    style={{ height: `${Math.max(8, heightPct)}%` }}
                  />
                )}
              </div>
              {/* Day label */}
              <span
                className={`text-[11px] leading-4 ${
                  bar.isToday
                    ? "font-bold text-[color:var(--color-primary)]"
                    : grayText
                }`}
              >
                {bar.label}
              </span>
            </div>
          );
        })}
      </div>
      <p className={`mt-3 text-[12px] leading-4 ${grayText}`}>
        Daily target: {dailyTarget}. Today&apos;s bar is still filling.
      </p>
    </section>
  );
}

// ─── Root ProgressTab ──────────────────────────────────────────────────────────

type ProgressTabProps = {
  data: ProgressTabData;
  projectId: string;
  /** Called when user opens the drawer for an enumerator row */
  onOpenDrawer: (row: EnumeratorProgressRow) => void;
};

export function ProgressTab({ data, projectId, onOpenDrawer }: ProgressTabProps) {
  return (
    <div className="mt-6 flex flex-col gap-6">
      {/* Stat cards — 1 col mobile, 2 tablet, 4 desktop */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {data.stats.map((stat, i) => (
          <ProgressStatCard key={i} stat={stat} />
        ))}
      </div>

      {/* Main two-column layout */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)]">
        {/* Left: enumerator table */}
        <section className={`${card} overflow-hidden`}>
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-6">
            <h2 className="text-[16px] font-extrabold text-[color:var(--color-text-primary)]">
              Progress by enumerator
            </h2>
            <span className={`text-[13px] ${grayText}`}>
              Target {data.targetPerEnumerator} households each
            </span>
          </div>

          {/* Desktop table */}
          <div className="hidden overflow-x-auto sm:block">
            <table className="w-full min-w-[560px] border-collapse text-left">
              <thead>
                <tr className="border-y border-[color:var(--color-border)] bg-[color:var(--color-bg-subtle)]">
                  {["Enumerator", "Done", "Today", "Last sync", "Status"].map(
                    (col) => (
                      <th
                        key={col}
                        scope="col"
                        className="px-4 py-2.5 text-[12px] font-bold text-[color:var(--color-text-secondary)] sm:px-5"
                      >
                        {col}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {data.enumerators.map((row) => (
                  <EnumRow
                    key={row.id}
                    row={row}
                    onOpen={() => onOpenDrawer(row)}
                  />
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile stacked cards */}
          <ul className="flex flex-col gap-3 p-4 sm:hidden">
            {data.enumerators.map((row) => (
              <EnumCard
                key={row.id}
                row={row}
                onOpen={() => onOpenDrawer(row)}
              />
            ))}
          </ul>

          <p className={`border-t border-[color:var(--color-border)] px-5 py-3 text-[12px] ${grayText}`}>
            {data.footerNote}
          </p>
        </section>

        {/* Right: Need a look + daily chart */}
        <div className="flex flex-col gap-6">
          <NeedALookPanel items={data.needALook} projectId={projectId} />
          <DailyChart bars={data.dailyBars} dailyTarget={data.dailyTarget} />
        </div>
      </div>
    </div>
  );
}
