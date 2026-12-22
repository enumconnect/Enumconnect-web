"use client";

import { useState, type ReactNode } from "react";
import { getNigerianLgas, nigerianStates } from "@/features/auth/lib/nigerianLocations";
import { InputField, Note, SelectField, boxCls } from "@/features/projects/components/FieldBits";
import { formatNaira, projectCost } from "@/features/projects/lib/cost";

export type LocationValue = {
  state: string;
  lgas: string[];
  sites: string;
  respondents: string;
  enumerators: number;
  pay: string;
};

const COUNTS = Array.from({ length: 30 }, (_, i) => String(i + 1));

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <div className="text-sm leading-5 font-bold text-[color:var(--color-text-primary)]">{title}</div>
      {children}
    </section>
  );
}

function LgaChips({
  state,
  value,
  onChange,
  error,
}: {
  state: string;
  value: string[];
  onChange: (lgas: string[]) => void;
  error?: string;
}) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const all = state ? getNigerianLgas(state) : [];
  const matches = all
    .filter((l) => !value.includes(l) && l.toLowerCase().includes(query.trim().toLowerCase()))
    .slice(0, 8);
  const add = (l: string) => {
    onChange([...value, l]);
    setQuery("");
  };

  return (
    <div className="relative flex flex-col gap-2">
      <span className="text-xs leading-4 font-bold text-[color:var(--color-text-primary)]">LGAs</span>
      <div className={`${boxCls(!!error)} flex min-h-11 flex-wrap items-center gap-2 py-1.5`}>
        {value.map((l) => (
          <span
            key={l}
            className="inline-flex items-center gap-1 rounded-md bg-[color:var(--color-bg-selected)] px-2 py-1 text-xs leading-4 font-semibold text-[color:var(--color-primary)]"
          >
            {l}
            <button
              type="button"
              aria-label={`Remove ${l}`}
              onClick={() => onChange(value.filter((x) => x !== l))}
              className="leading-none"
            >
              ×
            </button>
          </span>
        ))}
        <input
          aria-label="Add LGA"
          disabled={!state}
          value={query}
          placeholder={state ? "Add LGA" : "Select a state first"}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              if (matches[0]) add(matches[0]);
            } else if (e.key === "Backspace" && !query && value.length > 0) {
              onChange(value.slice(0, -1));
            }
          }}
          className="min-w-[80px] flex-1 bg-transparent text-sm outline-none placeholder:text-[color:var(--color-text-placeholder)]"
        />
      </div>
      {open && state && matches.length > 0 ? (
        <ul className="absolute top-full left-0 z-20 mt-1 max-h-48 w-full overflow-auto rounded-xl border border-[color:var(--color-border-default)] bg-white p-1 shadow-lg">
          {matches.map((l) => (
            <li key={l}>
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => add(l)}
                className="w-full rounded-md px-3 py-1.5 text-left text-xs leading-4 hover:bg-[color:var(--color-bg-selected)]"
              >
                {l}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      <Note error={error} hint="Choose the LGAs your research will cover." />
    </div>
  );
}

export function LocationStep({
  value,
  onChange,
  err,
}: {
  value: LocationValue;
  onChange: (patch: Partial<LocationValue>) => void;
  err: (field: string) => string | undefined;
}) {
  const pay = Number(value.pay.replace(/\D/g, "")) || 0;
  const cost = projectCost(value.enumerators, pay);
  const rows: [string, string, boolean][] = [
    ["Enumerator payments", formatNaira(cost.fieldwork), false],
    ["Service fee", formatNaira(cost.fee), false],
    ["Estimated total", formatNaira(cost.total), true],
  ];

  return (
    <div className="mt-6 flex flex-col gap-8">
      <Group title="Where">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <SelectField
            label="State"
            placeholder="Select a state"
            options={nigerianStates}
            value={value.state}
            onChange={(v) => onChange({ state: v, lgas: [] })}
            hint="Choose the state where fieldwork will take place."
            error={err("state")}
          />
          <LgaChips state={value.state} value={value.lgas} onChange={(lgas) => onChange({ lgas })} error={err("lgas")} />
        </div>
        <InputField
          label="Sites or Communities"
          optional
          placeholder="e.g., Gyadi-Gyadi, Hotoro North, Unguwa Uku"
          value={value.sites}
          onChange={(e) => onChange({ sites: e.target.value })}
          hint="Add specific towns, neighborhoods, or fieldwork sites."
        />
      </Group>

      <Group title="People">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <InputField
            label="Respondents"
            placeholder="e.g., Household heads aged 18 and over"
            value={value.respondents}
            onChange={(e) => onChange({ respondents: e.target.value })}
            hint="Describe who should participate in your research."
            error={err("respondents")}
          />
          <SelectField
            label="Enumerators Needed"
            placeholder="Select a number"
            options={COUNTS}
            value={value.enumerators > 0 ? String(value.enumerators) : ""}
            onChange={(v) => onChange({ enumerators: Number(v) || 0 })}
            hint="Choose how many enumerators you need for fieldwork."
            error={err("enumerators")}
          />
        </div>
      </Group>

      <Group title="Pay">
        <InputField
          label="Pay per Enumerator"
          prefix="₦"
          inputMode="numeric"
          placeholder="e.g., 20,000"
          value={pay > 0 ? pay.toLocaleString("en-NG") : ""}
          onChange={(e) => onChange({ pay: e.target.value.replace(/\D/g, "").slice(0, 9) })}
          hint="Enter the amount each enumerator will earn for this project."
          error={err("pay")}
        />
      </Group>

      <Group title="Estimated Project Cost">
        <div className="flex flex-col gap-3 rounded-[var(--radius-md)] border border-[color:var(--color-border)] p-4">
          {rows.map(([k, v, bold]) => (
            <div key={k} className={`flex items-center justify-between text-xs leading-4 ${bold ? "border-t border-[color:var(--color-border)] pt-3 font-bold" : ""}`}>
              <span className={bold ? "text-[color:var(--color-text-primary)]" : "text-[color:var(--color-text-secondary)]"}>{k}</span>
              <span className="font-bold text-[color:var(--color-text-primary)]">{v}</span>
            </div>
          ))}
        </div>
        <div className="rounded-[var(--radius-md)] bg-[#e3f2ff] px-4 py-3 text-xs leading-4 font-semibold text-[#1d5fbf]">
          Your estimated project cost includes enumerator payments and the service fee.
        </div>
      </Group>
    </div>
  );
}