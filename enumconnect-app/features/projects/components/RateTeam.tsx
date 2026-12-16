"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeftIcon, StarIcon } from "@/components/ui/Icons";
import { MeterBar } from "@/components/ui/MeterBar";
import { card, grayText } from "@/features/projects/components/WizardParts";
import type {
  RatableEnumerator,
  RateTeamData,
  SavedRating,
} from "@/features/projects/types/fieldworkMonitoring";

// ─── Star rating input ─────────────────────────────────────────────────────────

function StarInput({
  value,
  onChange,
  size = 28,
  label,
}: {
  value: number;
  onChange: (n: number) => void;
  size?: number;
  label: string;
}) {
  const [hover, setHover] = useState(0);
  const display = hover || value;

  return (
    <div className="flex items-center gap-1" role="group" aria-label={label}>
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          aria-label={`${star} star${star !== 1 ? "s" : ""}`}
          onClick={() => onChange(star)}
          onMouseEnter={() => setHover(star)}
          onMouseLeave={() => setHover(0)}
          className="focus-visible:outline-none"
        >
          <StarIcon
            size={size}
            className={
              star <= display
                ? "text-[color:var(--color-amber)]"
                : "text-[#e0e0e0]"
            }
          />
        </button>
      ))}
    </div>
  );
}

// ─── Trusted-team toggle ───────────────────────────────────────────────────────

function TrustedToggle({
  name,
  value,
  onChange,
}: {
  name: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  const firstName = name.split(" ")[0];
  return (
    <div
      className={`flex items-center gap-3 rounded-[12px] p-4 transition-colors ${
        value ? "bg-[color:var(--color-banner-bg)]" : "bg-[color:var(--color-bg-subtle)]"
      }`}
    >
      <button
        type="button"
        role="switch"
        aria-checked={value}
        onClick={() => onChange(!value)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
          value ? "bg-[color:var(--color-control-trust)]" : "bg-[#c8c8c8]"
        }`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
            value ? "translate-x-5" : "translate-x-0.5"
          }`}
        />
      </button>
      <div>
        <p className="text-[14px] font-bold text-[color:var(--color-text-primary)]">
          Add to my trusted team
        </p>
        <p className={`text-[12px] leading-4 ${grayText}`}>
          We&apos;ll invite {firstName} first when you post a similar project.
        </p>
      </div>
    </div>
  );
}

// ─── Expanded rating card ──────────────────────────────────────────────────────

function RatingCard({
  enumerator,
  initial,
  onSave,
  onSkip,
}: {
  enumerator: RatableEnumerator;
  initial: SavedRating | null;
  onSave: (rating: SavedRating) => void;
  onSkip: () => void;
}) {
  const [overall, setOverall] = useState(initial?.overall ?? 5);
  const [quality, setQuality] = useState(initial?.quality ?? 5);
  const [onTime, setOnTime] = useState(initial?.onTime ?? 5);
  const [instructions, setInstructions] = useState(
    initial?.followedInstructions ?? 4,
  );
  const [comment, setComment] = useState(initial?.comment ?? "");
  const [trusted, setTrusted] = useState(initial?.trusted ?? false);

  function handleSave() {
    onSave({
      enumeratorId: enumerator.id,
      overall,
      quality,
      onTime,
      followedInstructions: instructions,
      comment,
      trusted,
    });
  }

  return (
    <div
      className={`${card} border-2 border-[color:var(--color-primary)] p-5 sm:p-6`}
    >
      {/* Identity row */}
      <div className="flex items-center gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[color:var(--color-control-trust)] text-[14px] font-bold text-white">
          {enumerator.initials}
        </span>
        <div>
          <p className="text-[16px] font-extrabold text-[color:var(--color-text-primary)]">
            {enumerator.name}
          </p>
          <p className={`text-[12px] leading-4 ${grayText}`}>
            {enumerator.summaryLine}
          </p>
        </div>
      </div>

      {/* Overall stars */}
      <div className="mt-5">
        <p className="text-[14px] font-bold text-[color:var(--color-text-primary)]">
          Overall
        </p>
        <div className="mt-2">
          <StarInput
            value={overall}
            onChange={setOverall}
            size={32}
            label="Overall rating"
          />
        </div>
      </div>

      {/* Sub-ratings */}
      <div className="mt-5 flex flex-col gap-3">
        {[
          {
            label: "Quality of the data",
            value: quality,
            set: setQuality,
          },
          { label: "Finished on time", value: onTime, set: setOnTime },
          {
            label: "Followed the instructions",
            value: instructions,
            set: setInstructions,
          },
        ].map(({ label, value, set }) => (
          <div
            key={label}
            className="flex flex-wrap items-center justify-between gap-3"
          >
            <span className={`text-[14px] ${grayText}`}>{label}</span>
            <StarInput value={value} onChange={set} size={20} label={label} />
          </div>
        ))}
      </div>

      {/* Comment */}
      <div className="mt-5">
        <label className="block text-[14px] font-bold text-[color:var(--color-text-primary)]">
          Comment (optional)
          <input
            type="text"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="e.g. Careful and on time. Every visit had consent recorded."
            className="mt-2 h-11 w-full rounded-[10px] border border-[color:var(--color-border-default)] bg-white px-3 text-[14px] text-[color:var(--color-text-primary)] outline-none focus:border-[color:var(--color-primary)] focus:ring-1 focus:ring-[color:var(--color-primary)]"
          />
        </label>
      </div>

      {/* Trusted toggle */}
      <div className="mt-4">
        <TrustedToggle
          name={enumerator.name}
          value={trusted}
          onChange={setTrusted}
        />
      </div>

      {/* Actions */}
      <div className="mt-5 flex items-center justify-end gap-6">
        <button
          type="button"
          onClick={onSkip}
          className="text-[14px] font-bold text-[color:var(--color-primary)] hover:underline"
        >
          Skip
        </button>
        <button
          type="button"
          onClick={handleSave}
          className="inline-flex h-11 items-center rounded-[10px] bg-[color:var(--color-primary)] px-6 text-[14px] font-bold text-white hover:bg-[#17179b]"
        >
          Save rating
        </button>
      </div>
    </div>
  );
}

// ─── Collapsed enumerator row ─────────────────────────────────────────────────

function CollapsedRow({
  enumerator,
  saved,
  onRate,
}: {
  enumerator: RatableEnumerator;
  saved: SavedRating | null;
  onRate: () => void;
}) {
  return (
    <div className={`${card} flex flex-wrap items-center gap-3 p-4 sm:p-5`}>
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[color:var(--color-control-trust)] text-[14px] font-bold text-white">
        {enumerator.initials}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[14px] font-bold text-[color:var(--color-text-primary)]">
          {enumerator.name}
        </p>
        <p className={`text-[12px] leading-4 ${grayText}`}>
          {enumerator.summaryLine}
        </p>
      </div>
      {saved ? (
        <div className="flex items-center gap-3">
          {/* Show saved stars */}
          <div className="flex gap-0.5">
            {[1, 2, 3, 4, 5].map((s) => (
              <StarIcon
                key={s}
                size={16}
                className={
                  s <= saved.overall
                    ? "text-[color:var(--color-amber)]"
                    : "text-[#e0e0e0]"
                }
              />
            ))}
          </div>
          <span className="rounded-md bg-[color:var(--color-banner-bg)] px-2 py-0.5 text-[11px] font-bold text-[color:var(--color-banner-text)]">
            Rated
          </span>
        </div>
      ) : (
        <button
          type="button"
          onClick={onRate}
          className="text-[14px] font-bold text-[color:var(--color-primary)] hover:underline"
        >
          Rate
        </button>
      )}
    </div>
  );
}

// ─── Right side panel ─────────────────────────────────────────────────────────

function RatingSidePanel({
  ratedCount,
  total,
  deadline,
  trustedNames,
  trustedInitials,
  closeProjectHref,
}: {
  ratedCount: number;
  total: number;
  deadline: string;
  trustedNames: string;
  trustedInitials: string[];
  closeProjectHref: string;
}) {
  return (
    <aside className="flex flex-col gap-4">
      <div className={`${card} p-5`}>
        <p className="text-[18px] font-extrabold text-[color:var(--color-text-primary)]">
          {ratedCount} of {total} rated
        </p>
        <MeterBar
          value={(ratedCount / total) * 100}
          label="Rating progress"
          className="mt-3"
        />
        <p className={`mt-3 text-[13px] leading-5 ${grayText}`}>
          You can rate until {deadline}. After that, the project closes.
        </p>

        {/* Trusted team */}
        {trustedInitials.length > 0 && (
          <div className="mt-5 border-t border-[color:var(--color-border)] pt-4">
            <p className="text-[14px] font-bold text-[color:var(--color-text-primary)]">
              Your trusted team
            </p>
            <div className="mt-3 flex gap-2">
              {trustedInitials.map((init) => (
                <span
                  key={init}
                  className="grid size-9 place-items-center rounded-full bg-[color:var(--color-control-trust)] text-[13px] font-bold text-white"
                >
                  {init}
                </span>
              ))}
            </div>
            <p className={`mt-2 text-[12px] leading-5 ${grayText}`}>
              {trustedNames}. When you repeat this project, they&apos;re invited
              first.
            </p>
          </div>
        )}

        {/* Finish and close */}
        <Link
          href={closeProjectHref}
          className="mt-5 flex h-12 items-center justify-center rounded-[10px] bg-[color:var(--color-primary)] text-[14px] font-bold text-white hover:bg-[#17179b]"
        >
          Finish and close project
        </Link>
      </div>
    </aside>
  );
}

// ─── Root RateTeam ─────────────────────────────────────────────────────────────

export function RateTeam({ data }: { data: RateTeamData }) {
  const [expandedId, setExpandedId] = useState<string>(
    // Open the first unrated enumerator by default
    data.enumerators.find(
      (e) => !data.savedRatings.some((r) => r.enumeratorId === e.id),
    )?.id ?? data.enumerators[0]?.id ?? "",
  );
  const [ratings, setRatings] = useState<SavedRating[]>(data.savedRatings);
  const [trustedIds, setTrustedIds] = useState<string[]>(data.trustedTeamIds);

  function saveRating(rating: SavedRating) {
    setRatings((prev) => {
      const without = prev.filter((r) => r.enumeratorId !== rating.enumeratorId);
      return [...without, rating];
    });
    if (rating.trusted) {
      setTrustedIds((prev) =>
        prev.includes(rating.enumeratorId)
          ? prev
          : [...prev, rating.enumeratorId],
      );
    } else {
      setTrustedIds((prev) => prev.filter((id) => id !== rating.enumeratorId));
    }
    // Advance to next unrated
    const nextUnrated = data.enumerators.find(
      (e) =>
        e.id !== rating.enumeratorId &&
        !ratings.some((r) => r.enumeratorId === e.id),
    );
    setExpandedId(nextUnrated?.id ?? "");
  }

  function skipEnumerator(id: string) {
    const nextUnrated = data.enumerators.find(
      (e) =>
        e.id !== id && !ratings.some((r) => r.enumeratorId === e.id),
    );
    setExpandedId(nextUnrated?.id ?? "");
  }

  const ratedCount = ratings.length;
  const trustedEnumerators = data.enumerators.filter((e) =>
    trustedIds.includes(e.id),
  );
  const trustedInitials = trustedEnumerators.map((e) => e.initials);
  const trustedNames = trustedEnumerators.map((e) => e.name).join(" and ");

  return (
    <div className="mx-auto w-full max-w-[1200px]">
      {/* Back link */}
      <Link
        href={data.backHref}
        className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[color:var(--color-text-link)] hover:underline"
      >
        <ArrowLeftIcon size={14} />
        Back to project
      </Link>

      {/* Header */}
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <h1 className="text-[clamp(26px,4vw,34px)] font-extrabold text-[color:var(--color-text-primary)]">
          Rate your team
        </h1>
        <span className="rounded-md bg-[#eef0ff] px-2 py-0.5 text-[12px] font-bold text-[color:var(--color-primary)]">
          Completed
        </span>
      </div>
      <p className={`mt-1 text-[15px] ${grayText}`}>
        {data.projectTitle} · All work approved and paid
      </p>

      {/* Lilac banner */}
      <div className="mt-5 rounded-[var(--radius-lg)] bg-[#f1f1ff] px-4 py-3 text-[13px] leading-5 text-[color:var(--color-primary)]">
        Your ratings help other researchers choose well. Enumerators see your
        stars and comment, but not who else rated them.
      </div>

      {/* Two-column layout */}
      <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.9fr)_minmax(260px,1fr)]">
        {/* Left: enumerator list */}
        <div className="flex flex-col gap-3">
          {data.enumerators.map((enumerator) => {
            const saved =
              ratings.find((r) => r.enumeratorId === enumerator.id) ?? null;
            const isExpanded = expandedId === enumerator.id;

            if (isExpanded) {
              return (
                <RatingCard
                  key={enumerator.id}
                  enumerator={enumerator}
                  initial={saved}
                  onSave={saveRating}
                  onSkip={() => skipEnumerator(enumerator.id)}
                />
              );
            }

            return (
              <CollapsedRow
                key={enumerator.id}
                enumerator={enumerator}
                saved={saved}
                onRate={() => setExpandedId(enumerator.id)}
              />
            );
          })}
        </div>

        {/* Right: progress panel */}
        <RatingSidePanel
          ratedCount={ratedCount}
          total={data.enumerators.length}
          deadline={data.rateDeadline}
          trustedNames={trustedNames}
          trustedInitials={trustedInitials}
          closeProjectHref={data.closeProjectHref}
        />
      </div>
    </div>
  );
}
