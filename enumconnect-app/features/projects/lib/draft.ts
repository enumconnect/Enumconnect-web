import type { DocumentFile, OtherDocument } from "@/features/projects/components/DocumentsStep";
import { isChoice, newSection, type QuestionSection } from "@/features/projects/components/QuestionnaireStep";

export type Draft = {
  title: string;
  topic: string;
  studyType: string;
  objective: string;
  state: string;
  lgas: string[];
  sites: string;
  respondents: string;
  enumerators: number;
  pay: string;
  startDate: string;
  endDate: string;
  method: string;
  languages: string[];
  education: string;
  experience: string;
  otherRequirements: string;
  fieldInstructions: string;
  questionMode: "" | "build" | "upload";
  consent: string;
  sections: QuestionSection[];
  questionnaireFile: string;
  documents: Record<string, DocumentFile | undefined>;
  otherDocuments: OtherDocument[];
};

export const EMPTY: Draft = {
  title: "",
  topic: "",
  studyType: "",
  objective: "",
  state: "",
  lgas: [],
  sites: "",
  respondents: "",
  enumerators: 0,
  pay: "",
  startDate: "",
  endDate: "",
  method: "Face-to-face interviews",
  languages: [],
  education: "",
  experience: "",
  otherRequirements: "",
  fieldInstructions: "",
  questionMode: "",
  consent: "",
  sections: [newSection(1)],
  questionnaireFile: "",
  documents: {},
  otherDocuments: [],
};

export type Issue = { field: string; message: string };

export const payAmount = (d: Draft) => Number(d.pay.replace(/\D/g, "")) || 0;

export function validate(step: number, d: Draft): Issue[] {
  const issues: Issue[] = [];
  const add = (field: string, message: string) => issues.push({ field, message });

  if (step === 0) {
    if (!d.title.trim()) add("title", "Enter a project title.");
    if (!d.topic) add("topic", "Select a research topic.");
    if (!d.studyType) add("studyType", "Select a study type.");
    if (!d.objective.trim()) add("objective", "Enter your research objective.");
  }
  if (step === 1) {
    if (!d.state) add("state", "Select a state.");
    if (d.lgas.length === 0) add("lgas", "Choose at least one LGA.");
    if (!d.respondents.trim()) add("respondents", "Describe who should participate.");
    if (d.enumerators < 1) add("enumerators", "Choose how many enumerators you need.");
    if (payAmount(d) < 1) add("pay", "Enter the amount each enumerator will earn.");
  }
  if (step === 2) {
    if (!d.startDate) add("startDate", "Choose a start date.");
    if (!d.endDate) add("endDate", "Choose an end date.");
    else if (d.startDate && d.endDate < d.startDate) add("endDate", "End date can't be before the start date.");
    if (d.languages.length === 0) add("languages", "Choose at least one language.");
  }
  if (step === 3) {
    if (d.questionMode === "") add("mode", "Create a questionnaire or upload a file to continue.");
    else if (d.questionMode === "upload") {
      if (!d.questionnaireFile) add("file", "Upload a PDF or DOCX file to continue.");
    } else {
      const qs = d.sections.flatMap((x) => x.questions);
      if (qs.length === 0) add("questions", "Add at least one question.");
      else {
        if (qs.some((q) => !q.text.trim())) add("questionText", "Every question needs some text.");
        if (qs.some((q) => isChoice(q.type) && q.options.filter((o) => o.trim()).length < 2))
          add("options", "Choice questions need at least two options.");
      }
    }
    if (!d.consent.trim()) add("consent", "Enter a participant consent statement.");
  }
  return issues;
}