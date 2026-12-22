"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { card, grayText } from "@/features/projects/components/WizardParts";
import { REPEAT_KEY, type RepeatPosted } from "@/features/projects/lib/repeat";

const FALLBACK: RepeatPosted = {
  title: "Household water use survey (Round 2)",
  dates: "9 to 13 Mar 2027",
  invited: [
    { name: "Ibrahim M.", initials: "IM" },
    { name: "Aisha B.", initials: "AB" },
  ],
  openPlaces: 3,
};

export function RepeatPostedScreen() {
  const params = useParams<{ id: string }>();
  const [data, setData] = useState<RepeatPosted>(FALLBACK);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(REPEAT_KEY);
      if (raw) setData(JSON.parse(raw) as RepeatPosted);
    } catch {
      /* keep the sample details */
    }
  }, []);

  const places = data.openPlaces;

  return (
    <div className="mx-auto w-full max-w-[1200px] px-6 pt-10 pb-16">
      <div className={`${card} mx-auto max-w-[580px] p-8 text-center`}>
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-[color:var(--color-control-trust)] text-2xl text-white">✓</span>
        <div role="heading" aria-level={1} className="mt-4 text-[28px] leading-9 font-extrabold text-[color:var(--color-text-primary)]">
          Your project is posted
        </div>
        <p className={`mt-2 text-sm leading-5 ${grayText}`}>
          {data.title} · {data.dates}
        </p>

        <ul className="mt-5 overflow-hidden rounded-[var(--radius-md)] border border-[color:var(--color-border)] text-left">
          {data.invited.map((p) => (
            <li key={p.name} className="flex items-center gap-3 border-b border-[color:var(--color-border)] px-4 py-3">
              <span className="grid size-8 place-items-center rounded-full bg-[color:var(--color-banner-bg)] text-[10px] font-bold text-[color:var(--color-banner-text)]">
                {p.initials}
              </span>
              <span>
                <span className="block text-xs leading-4 font-bold text-[color:var(--color-text-primary)]">{p.name}</span>
                <span className={`block text-[11px] leading-4 ${grayText}`}>Invited · Replies due in 48 hours</span>
              </span>
            </li>
          ))}
          {places > 0 ? (
            <li className="flex items-center gap-3 px-4 py-3">
              <span className="grid size-8 place-items-center rounded-full bg-[color:var(--color-banner-bg)] text-base text-[color:var(--color-control-trust)]">+</span>
              <span>
                <span className="block text-xs leading-4 font-bold text-[color:var(--color-text-primary)]">
                  {places} open place{places === 1 ? "" : "s"}
                </span>
                <span className={`block text-[11px] leading-4 ${grayText}`}>Visible to verified enumerators near Kano.</span>
              </span>
            </li>
          ) : null}
        </ul>

        <div className="mt-4 rounded-[var(--radius-md)] bg-[color:var(--color-bg-selected)] px-4 py-3 text-left">
          <div className="text-xs leading-4 font-bold text-[color:var(--color-text-primary)]">What happens next</div>
          <p className={`text-[11px] leading-4 ${grayText}`}>
            Once your team is full, you&apos;ll see the final cost and fund your project, just like last time.
          </p>
        </div>

        <div className="mt-5 flex items-center justify-center gap-3">
          <Link
            href="/researcher/projects"
            className="inline-flex h-10 items-center rounded-[var(--radius-md)] border border-[color:var(--color-primary)] px-4 text-xs font-bold text-[color:var(--color-primary)]"
          >
            Back to projects
          </Link>
          <Link
            href={`/researcher/projects/${params.id}/applicants`}
            className="inline-flex h-10 items-center rounded-[var(--radius-md)] bg-[color:var(--color-primary)] px-4 text-xs font-bold text-white"
          >
            See applicants
          </Link>
        </div>
      </div>
    </div>
  );
}