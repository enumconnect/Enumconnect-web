"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { PUBLISHED_KEY, type PublishedSummary } from "@/features/projects/lib/published";

const FALLBACK: PublishedSummary = {
  title: "Household water use survey",
  state: "Kano",
  lgas: ["Nassarawa", "Tarauni"],
  enumerators: 5,
  closes: "",
};

export function PublishedScreen() {
  const params = useParams<{ id: string }>();
  const [data, setData] = useState<PublishedSummary>(FALLBACK);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(PUBLISHED_KEY);
      if (raw) setData(JSON.parse(raw) as PublishedSummary);
    } catch {
      /* keep the sample details */
    }
  }, []);

  const rows: [string, string][] = [
    ["Sites", [data.state, data.lgas.join(", ")].filter(Boolean).join(": ")],
    ["Enumerators needed", String(data.enumerators)],
    ["Applications close", data.closes || "Not set"],
  ];

  return (
    <div className="mx-auto w-full max-w-[1200px] px-6 pt-8 pb-16">
      <Link href="/researcher/projects" className="text-xs leading-4 font-bold text-[color:var(--color-text-link)]">
        ← Back to projects
      </Link>
      <div role="heading" aria-level={1} className="mt-2 text-[32px] leading-10 font-extrabold text-[color:var(--color-text-primary)]">
        Project Published
      </div>
      <p className="mt-1 text-sm leading-5 text-[color:var(--color-text-secondary)]">
        {data.title}
        {data.state ? `, ${data.state}` : ""}
      </p>

      <div className="mt-6 flex max-w-[700px] flex-col gap-4">
        <div className="rounded-xl bg-[color:var(--color-banner-bg)] p-5">
          <div className="flex items-center gap-2 text-[11px] leading-4 font-bold text-[color:var(--color-banner-text)]">
            <span className="size-1.5 rounded-full bg-[color:var(--color-control-trust)]" />
            Published
          </div>
          <div className="mt-2 text-2xl leading-8 font-extrabold text-[color:var(--color-text-primary)]">Your project is now live.</div>
          <p className="mt-1 text-sm leading-5 text-[color:var(--color-text-body)]">
            You can review applications and manage your project from your dashboard.
          </p>
        </div>

        <dl className="rounded-xl border border-[color:var(--color-border)] bg-[color:var(--color-bg-surface)]">
          {rows.map(([k, v], i) => (
            <div
              key={k}
              className={`flex items-center justify-between px-4 py-3 text-xs leading-4 ${i > 0 ? "border-t border-[color:var(--color-border)]" : ""}`}
            >
              <dt className="text-[color:var(--color-text-secondary)]">{k}</dt>
              <dd className="font-bold text-[color:var(--color-text-primary)]">{v}</dd>
            </div>
          ))}
        </dl>

        <Link
          href={`/researcher/projects/${params.id}/find-enumerators`}
          className="inline-flex h-12 w-fit items-center rounded-[var(--radius-md)] bg-[color:var(--color-primary)] px-6 text-sm font-bold text-white"
        >
          Find Enumerators
        </Link>
      </div>
    </div>
  );
}