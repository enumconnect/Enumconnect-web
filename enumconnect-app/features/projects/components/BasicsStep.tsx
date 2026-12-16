"use client";

import { AreaField, InputField, SelectField } from "@/features/projects/components/FieldBits";

export type BasicsValue = { title: string; topic: string; studyType: string; objective: string };

const TOPICS = [
  "Public health",
  "Education",
  "Agriculture and food",
  "Water and sanitation",
  "Economics and markets",
  "Governance and civic life",
  "Environment and climate",
  "Gender and social inclusion",
  "Other",
];
const STUDY_TYPES = ["Household survey", "Interviews", "Focus groups", "Health facility survey"];

export function BasicsStep({
  value,
  onChange,
  err,
}: {
  value: BasicsValue;
  onChange: (patch: Partial<BasicsValue>) => void;
  err: (field: string) => string | undefined;
}) {
  return (
    <div className="mt-6 flex flex-col gap-6">
      <InputField
        label="Project Title"
        placeholder="e.g., Household Health Survey in Lagos State"
        maxLength={80}
        value={value.title}
        onChange={(e) => onChange({ title: e.target.value })}
        hint="Give your project a clear, descriptive title."
        error={err("title")}
      />
      <SelectField
        label="Research Topic"
        placeholder="Select a topic"
        options={TOPICS}
        value={value.topic}
        onChange={(v) => onChange({ topic: v })}
        hint="Choose the topic that best describes your study."
        error={err("topic")}
      />
      <SelectField
        label="Study Type"
        placeholder="Select a study type"
        options={STUDY_TYPES}
        value={value.studyType}
        onChange={(v) => onChange({ studyType: v })}
        hint="Tell us what type of research you're conducting."
        error={err("studyType")}
      />
      <AreaField
        label="Research Objective"
        placeholder="e.g., Understand healthcare access among households in Lagos."
        maxLength={500}
        value={value.objective}
        onChange={(e) => onChange({ objective: e.target.value })}
        hint="Explain the purpose and goals of your study."
        error={err("objective")}
      />
    </div>
  );
}