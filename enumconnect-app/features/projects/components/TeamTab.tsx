"use client";

import { useState } from "react";
import { DownloadIcon, PrinterIcon, QrCodeIcon } from "@/components/ui/Icons";
import { card, grayText } from "@/features/projects/components/WizardParts";
import type {
  FieldPassCard,
  PassStatus,
  TeamMember,
  TeamTabData,
} from "@/features/projects/types/fieldworkMonitoring";

// ─── Pass status badge ─────────────────────────────────────────────────────────

const PASS_STATUS: Record<PassStatus, { label: string; cls: string }> = {
  active: {
    label: "Active",
    cls: "bg-[color:var(--color-banner-bg)] text-[color:var(--color-banner-text)]",
  },
  pending: {
    label: "Pending",
    cls: "bg-[#fff3e0] text-[#b45309]",
  },
  revoked: {
    label: "Revoked",
    cls: "bg-[#fdecec] text-[#c62828]",
  },
};

function PassBadge({ status }: { status: PassStatus }) {
  const { label, cls } = PASS_STATUS[status];
  return (
    <span className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${cls}`}>
      {label}
    </span>
  );
}

// ─── Team member row (desktop) ─────────────────────────────────────────────────

function MemberRow({
  member,
  selected,
  onSelect,
}: {
  member: TeamMember;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <tr
      className={`cursor-pointer border-t border-[color:var(--color-border)] transition-colors ${
        selected ? "bg-[color:var(--color-bg-selected)]" : "hover:bg-[color:var(--color-bg-subtle)]"
      }`}
      onClick={onSelect}
    >
      {/* Enumerator */}
      <td className="px-4 py-3 sm:px-5">
        <div className="flex items-center gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[color:var(--color-control-trust)] text-[12px] font-bold text-white">
            {member.initials}
          </span>
          <div>
            <p className="text-[14px] font-bold text-[color:var(--color-text-primary)]">
              {member.name}
            </p>
            <p className={`text-[12px] ${grayText}`}>{member.enumId}</p>
          </div>
        </div>
      </td>

      {/* Area */}
      <td className={`px-4 py-3 text-[13px] sm:px-5 ${grayText}`}>
        {member.area}
      </td>

      {/* Dates */}
      <td className={`whitespace-nowrap px-4 py-3 text-[13px] sm:px-5 ${grayText}`}>
        {member.dates}
      </td>

      {/* Pass number */}
      <td className={`px-4 py-3 text-[13px] font-mono sm:px-5 ${grayText}`}>
        {member.passNumber}
      </td>

      {/* Status */}
      <td className="px-4 py-3 sm:px-5">
        <div className="flex flex-col gap-1">
          <PassBadge status={member.status} />
          {member.statusDetail && member.status === "active" && (
            <div className="mt-1 flex gap-2">
              <button
                type="button"
                className="text-[12px] font-bold text-[color:var(--color-text-link)] hover:underline"
              >
                View
              </button>
              <span className={grayText}>·</span>
              <button
                type="button"
                className="text-[12px] font-bold text-[#c62828] hover:underline"
              >
                Revoke
              </button>
            </div>
          )}
          {member.statusDetail && member.status !== "active" && (
            <p className={`text-[11px] leading-4 ${grayText}`}>{member.statusDetail}</p>
          )}
        </div>
      </td>
    </tr>
  );
}

// ─── Mobile member card ────────────────────────────────────────────────────────

function MemberCard({
  member,
  selected,
  onSelect,
}: {
  member: TeamMember;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <li
      onClick={onSelect}
      className={`${card} cursor-pointer p-4 ${selected ? "ring-2 ring-[color:var(--color-primary)]" : ""}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[color:var(--color-control-trust)] text-[12px] font-bold text-white">
            {member.initials}
          </span>
          <div>
            <p className="text-[14px] font-bold text-[color:var(--color-text-primary)]">
              {member.name}
            </p>
            <p className={`text-[12px] ${grayText}`}>{member.enumId}</p>
          </div>
        </div>
        <PassBadge status={member.status} />
      </div>
      <dl className="mt-3 grid grid-cols-2 gap-2 border-t border-[color:var(--color-border)] pt-3 text-[12px]">
        <div>
          <dt className={grayText}>Area</dt>
          <dd className="font-semibold text-[color:var(--color-text-body)]">{member.area}</dd>
        </div>
        <div>
          <dt className={grayText}>Dates</dt>
          <dd className="font-semibold text-[color:var(--color-text-body)]">{member.dates}</dd>
        </div>
        <div className="col-span-2">
          <dt className={grayText}>Pass number</dt>
          <dd className="font-mono font-semibold text-[color:var(--color-text-body)]">
            {member.passNumber}
          </dd>
        </div>
      </dl>
    </li>
  );
}

// ─── Field pass preview card ──────────────────────────────────────────────────

function FieldPassPreview({ pass }: { pass: FieldPassCard }) {
  return (
    <section className={`${card} p-5`}>
      <div className="flex items-center justify-between gap-3">
        <span className="text-[15px] font-extrabold text-[color:var(--color-text-primary)]">
          Field pass
        </span>
        <PassBadge status={pass.status} />
      </div>

      {/* Pass card replica */}
      <div className="mt-4 overflow-hidden rounded-[14px] bg-[color:var(--color-primary)] p-4 text-white">
        <p className="text-[10px] font-bold uppercase tracking-widest opacity-70">
          EnumConnect field pass
        </p>
        <div className="mt-3 flex items-center gap-3">
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[color:var(--color-control-trust)] text-[14px] font-bold text-white">
            {pass.initials}
          </span>
          <div>
            <p className="text-[16px] font-extrabold">{pass.memberName}</p>
            <p className="text-[12px] opacity-80">
              Enumerator ID {pass.enumId} · Verified
            </p>
          </div>
        </div>

        <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-[12px]">
          {[
            ["Project", pass.project],
            ["Area", pass.area],
            ["Valid", pass.valid],
            ["Contact", pass.contact],
            ["Pass no.", pass.passNumber],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="opacity-60">{k}</dt>
              <dd className="font-semibold">{v}</dd>
            </div>
          ))}
        </dl>

        {/* QR placeholder */}
        <div className="mt-4 flex items-end justify-between">
          <div className="rounded-[8px] bg-white p-2 text-[color:var(--color-primary)]">
            <QrCodeIcon size={56} />
          </div>
          <p className="ml-3 max-w-[140px] text-[11px] leading-4 opacity-70">
            Scan to check this pass is still active at enumconnect.com/check
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-4 flex gap-3">
        <button
          type="button"
          className="inline-flex h-9 items-center gap-1.5 rounded-[8px] border border-[color:var(--color-primary)] px-4 text-[13px] font-bold text-[color:var(--color-primary)] hover:bg-[color:var(--color-bg-selected)]"
        >
          <DownloadIcon size={14} />
          Download PDF
        </button>
        <button
          type="button"
          className="inline-flex h-9 items-center gap-1.5 rounded-[8px] border border-[color:var(--color-border-default)] px-4 text-[13px] font-bold text-[color:var(--color-text-body)] hover:bg-[color:var(--color-bg-subtle)]"
        >
          <PrinterIcon size={14} />
          Print
        </button>
      </div>

      {/* Assignment letter */}
      <div className="mt-4 border-t border-[color:var(--color-border)] pt-4">
        <p className="text-[13px] font-bold text-[color:var(--color-text-primary)]">
          Assignment letter
        </p>
        <p className={`mt-1 text-[12px] leading-5 ${grayText}`}>
          Each enumerator also gets a letter with the pass number and a phone
          line sites can call if the QR page can't load.
        </p>
        <button
          type="button"
          className="mt-2 text-[13px] font-bold text-[color:var(--color-text-link)] hover:underline"
        >
          Download letter
        </button>
      </div>

      {/* Report */}
      <button
        type="button"
        className="mt-4 text-[13px] font-bold text-[#c62828] hover:underline"
      >
        Report a lost or misused pass
      </button>
    </section>
  );
}

// ─── Root TeamTab ──────────────────────────────────────────────────────────────

type TeamTabProps = {
  data: TeamTabData;
  onAddToTeam?: () => void;
};

export function TeamTab({ data, onAddToTeam }: TeamTabProps) {
  const [selectedId, setSelectedId] = useState(data.selectedPassMemberId);
  const selectedMember = data.members.find((m) => m.id === selectedId);

  return (
    <div className="mt-6 flex flex-col gap-6">
      {/* Auth banner */}
      <div className="flex items-start gap-3 rounded-[10px] border border-[color:var(--color-banner-bg)] bg-[color:var(--color-banner-bg)] px-4 py-3 text-[13px] text-[color:var(--color-banner-text)]">
        <span className="mt-0.5 shrink-0 text-[color:var(--color-control-trust)]">✓</span>
        <p>{data.authBannerText}</p>
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(280px,1fr)]">
        {/* Left: member table */}
        <section className={`${card} overflow-hidden`}>
          {/* Desktop table */}
          <div className="hidden overflow-x-auto sm:block">
            <table className="w-full min-w-[580px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[color:var(--color-border)] bg-[color:var(--color-bg-subtle)]">
                  {["Enumerator", "Area", "Dates", "Pass number", "Status"].map(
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
                {data.members.map((m) => (
                  <MemberRow
                    key={m.id}
                    member={m}
                    selected={m.id === selectedId}
                    onSelect={() => setSelectedId(m.id)}
                  />
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile stacked cards */}
          <ul className="flex flex-col gap-3 p-4 sm:hidden">
            {data.members.map((m) => (
              <MemberCard
                key={m.id}
                member={m}
                selected={m.id === selectedId}
                onSelect={() => setSelectedId(m.id)}
              />
            ))}
          </ul>

          {/* Info notes */}
          {data.infoNotes.length > 0 && (
            <div className="border-t border-[color:var(--color-border)] bg-[color:var(--color-bg-subtle)] px-5 py-3">
              {data.infoNotes.map((note, i) => (
                <p key={i} className={`text-[12px] leading-5 ${grayText} ${i > 0 ? "mt-2" : ""}`}>
                  {note}
                </p>
              ))}
            </div>
          )}
        </section>

        {/* Right: field pass preview */}
        {selectedMember && <FieldPassPreview pass={data.fieldPass} />}
      </div>
    </div>
  );
}
