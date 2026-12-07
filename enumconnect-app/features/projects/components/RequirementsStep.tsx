"use client";

import { TextField } from "@/components/ui/TextField";
import { Msg, Section, SelectBox, TextArea, grayText, labelCls } from "@/features/projects/components/WizardParts";

export type RequirementsValue = {
  startDate: string;
  endDate: string;
  method: string;
  languages: string[];
  education: string;
  experience: string;
  otherRequirements: string;
};

const METHODS = [
  { value: "phone", title: "Phone or tablet", note: "Enumerators use the EnumConnect app" },
  { value: "paper", title: "Paper", note: "You collect the forms after fieldwork" },
  { value: "interviews", title: "Interviews or focus groups", note: "Recorded sessions with notes" },
];
const LANGUAGES = ["Hausa", "English", "Pidgin", "Yoruba", "Igbo", "Other"];
const EDUCATION = ["SSCE", "OND or NCE", "HND or Bachelor's degree", "Master's degree or higher"];
const EXPERIENCE = ["At least 1 past survey", "At least 3 past surveys", "At least 5 past surveys"];

function fieldworkDays(start: string, end: string) {
  const a = Date.parse(start);
  const b = Date.parse(end);
  if (Number.isNaN(a) || Number.isNaN(b) || b < a) return 0;
  return Math.round((b - a) / 86400000) + 1;
}

export function RequirementsStep({
  value,
  onChange,
  err,
}: {
  value: RequirementsValue;
  onChange: (patch: Partial<RequirementsValue>) => void;
  err: (field: string) => string | undefined;
}) {
  const days = fieldworkDays(value.startDate, value.endDate);
  const toggle = (lang: string) =>
    onChange({
      languages: value.languages.includes(lang)
        ? value.languages.filter((l) => l !== lang)
        : [...value.languages, lang],
    });

  return (
    <div className="mt-8 flex flex-col gap-8">
      <Section title="Dates" note="">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <TextField
            label="Start date"
            type="date"
            name="startDate"
            value={value.startDate}
            onChange={(e) => onChange({ startDate: e.target.value })}
            error={err("startDate")}
          />
          <TextField
            label="End date"
            type="date"
            name="endDate"
            min={value.startDate || undefined}
            value={value.endDate}
            onChange={(e) => onChange({ endDate: e.target.value })}
            error={err("endDate")}
          />
        </div>
        {days > 0 ? (
          <p className="text-xs leading-4 font-semibold text-[color:var(--color-control-trust)]">
            {days} day{days === 1 ? "" : "s"} of fieldwork
          </p>
        ) : null}
      </Section>

      <Section title="Collection method" note="">
        <div role="radiogroup" aria-label="Collection method" className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {METHODS.map((m) => {
            const on = value.method === m.value;
            return (
              <label
                key={m.value}
                className={`flex cursor-pointer gap-2 rounded-[var(--radius-md)] border p-3 ${
                  on
                    ? "border-[color:var(--color-primary)] bg-[color:var(--color-bg-selected)]"
                    : "border-[color:var(--color-border-default)] bg-[color:var(--color-bg-surface)]"
                }`}
              >
                <input
                  type="radio"
                  name="method"
                  value={m.value}
                  checked={on}
                  onChange={() => onChange({ method: m.value })}
                  className="mt-0.5 size-4 accent-[color:var(--color-primary)]"
                />
                <span className="flex flex-col">
                  <span className="text-sm leading-5 font-bold text-[color:var(--color-text-primary)]">{m.title}</span>
                  <span className={`text-xs leading-4 ${grayText}`}>{m.note}</span>
                </span>
              </label>
            );
          })}
        </div>
      </Section>

      <Section title="Who can apply" note="Only verified enumerators who meet these see the Apply button.">
        <div className="flex flex-col gap-2">
          <span className={labelCls}>Languages</span>
          <div className="flex flex-wrap gap-2">
            {LANGUAGES.map((lang) => {
              const on = value.languages.includes(lang);
              return (
                <button
                  key={lang}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(lang)}
                  className={`rounded-full border px-3 py-1.5 text-xs leading-4 font-semibold ${
                    on
                      ? "border-[color:var(--color-primary)] bg-[color:var(--color-primary)] text-white"
                      : "border-[color:var(--color-border-default)] text-[color:var(--color-text-body)]"
                  }`}
                >
                  {lang === "Other" ? "+ Other" : lang}
                </button>
              );
            })}
          </div>
          <Msg error={err("languages")} />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <SelectBox
            label="Minimum education"
            value={value.education}
            onChange={(v) => onChange({ education: v })}
            options={EDUCATION}
            placeholder="No minimum"
          />
          <SelectBox
            label="Experience"
            value={value.experience}
            onChange={(v) => onChange({ experience: v })}
            options={EXPERIENCE}
            placeholder="No experience needed"
          />
        </div>
        <TextArea
          label="Other requirements (optional)"
          value={value.otherRequirements}
          onChange={(e) => onChange({ otherRequirements: e.target.value })}
          maxLength={300}
          hint={`${value.otherRequirements.length} / 300`}
        />
      </Section>
    </div>
  );
}