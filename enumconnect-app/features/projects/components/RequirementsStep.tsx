"use client";

import { useId, type ReactNode } from "react";
import { InputField, Note, SelectField, boxCls } from "@/features/projects/components/FieldBits";

export type RequirementsValue = {
  startDate: string;
  endDate: string;
  method: string;
  languages: string[];
  education: string;
  experience: string;
  otherRequirements: string;
  fieldInstructions: string;
};

const METHODS = [
  { value: "Face-to-face interviews", note: "Conduct in-person interviews directly with respondents." },
  { value: "Phone interviews", note: "Collect responses via phone calls." },
  { value: "Online surveys", note: "Gather responses through web questionnaires." },
  { value: "Focus groups", note: "Lead guided group discussions for shared insights." },
];
const LANGUAGES = ["Hausa", "English", "Pidgin", "Yoruba", "Igbo", "Other"];
const EDUCATION = ["SSCE", "OND or NCE", "HND or Bachelor's degree", "Master's degree or higher"];
const EXPERIENCE = ["At least 1 past survey", "At least 3 past surveys", "At least 5 past surveys"];

function Group({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <div>
        <div className="text-sm leading-5 font-bold text-[color:var(--color-text-primary)]">{title}</div>
        {note ? <p className="text-xs leading-4 text-[color:var(--color-text-secondary)]">{note}</p> : null}
      </div>
      {children}
    </section>
  );
}

function OptionalArea({
  label,
  hint,
  value,
  onChange,
  maxLength,
}: {
  label: string;
  hint: string;
  value: string;
  onChange: (v: string) => void;
  maxLength: number;
}) {
  const id = useId();
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-xs leading-4 font-bold text-[color:var(--color-text-primary)]">
        {label}
        <span className="font-normal text-[color:var(--color-text-secondary)]"> (Optional)</span>
      </label>
      <textarea
        id={id}
        rows={3}
        maxLength={maxLength}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${boxCls(false)} resize-y py-3`}
      />
      <Note hint={hint} />
    </div>
  );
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
  const toggle = (lang: string) =>
    onChange({
      languages: value.languages.includes(lang)
        ? value.languages.filter((l) => l !== lang)
        : [...value.languages, lang],
    });

  return (
    <div className="mt-6 flex flex-col gap-8">
      <Group title="Project Date">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <InputField
            label="Start Date"
            type="date"
            value={value.startDate}
            onChange={(e) => onChange({ startDate: e.target.value })}
            hint="When should fieldwork begin?"
            error={err("startDate")}
          />
          <InputField
            label="End Date"
            type="date"
            min={value.startDate || undefined}
            value={value.endDate}
            onChange={(e) => onChange({ endDate: e.target.value })}
            hint="When should fieldwork end?"
            error={err("endDate")}
          />
        </div>
      </Group>

      <Group title="Collection Method">
        <div role="radiogroup" aria-label="Collection Method" className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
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
                  className="mt-0.5 size-4 shrink-0 accent-[color:var(--color-primary)]"
                />
                <span className="flex flex-col">
                  <span className="text-xs leading-4 font-bold text-[color:var(--color-text-primary)]">{m.value}</span>
                  <span className="text-[11px] leading-4 text-[color:var(--color-text-secondary)]">{m.note}</span>
                </span>
              </label>
            );
          })}
        </div>
        <Note hint="Choose the method your research will use." />
      </Group>

      <Group title="Who Can Apply" note="Set the skills and qualifications enumerators need.">
        <div className="flex flex-col gap-2">
          <span className="text-xs leading-4 font-bold text-[color:var(--color-text-primary)]">Languages</span>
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
          <Note error={err("languages")} hint="Choose the languages enumerators should speak or understand." />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <SelectField
            label="Minimum Education"
            value={value.education}
            onChange={(v) => onChange({ education: v })}
            options={EDUCATION}
            placeholder="No minimum"
            hint="Choose the minimum education level enumerators need."
          />
          <SelectField
            label="Experience Level"
            value={value.experience}
            onChange={(v) => onChange({ experience: v })}
            options={EXPERIENCE}
            placeholder="No experience needed"
            hint="Choose the fieldwork experience enumerators need."
          />
        </div>
        <OptionalArea
          label="Other Requirements"
          hint="Add any extra skills, tools, or qualifications."
          value={value.otherRequirements}
          onChange={(v) => onChange({ otherRequirements: v })}
          maxLength={300}
        />
        <OptionalArea
          label="Field Instructions"
          hint="Tell your team anything they need to know in the field. Enumerators see this on their assignment."
          value={value.fieldInstructions}
          onChange={(v) => onChange({ fieldInstructions: v })}
          maxLength={600}
        />
      </Group>
    </div>
  );
}