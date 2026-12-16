"use client";

import { RadioOptionModal } from "./RadioOptionModal";
import type { ActionModalData } from "@/features/projects/types/fieldworkMonitoring";

type Props = {
  open: boolean;
  /** First name of the enumerator, e.g. "Chinedu" */
  enumeratorFirstName: string;
  /** e.g. "Household 31" */
  householdLabel: string;
  onClose: () => void;
  /** TODO: connect API — submit rejection with reason + note */
  onConfirm: (reason: string, note: string) => void;
};

export function RejectModal({
  open,
  enumeratorFirstName,
  householdLabel,
  onClose,
  onConfirm,
}: Props) {
  const data: ActionModalData = {
    title: `Reject ${householdLabel}?`,
    description: `${enumeratorFirstName} will see your reason and can reply. Be specific so he knows what went wrong.`,
    radioLabel: "Why are you rejecting it?",
    options: [
      { id: "outside_area",    label: "Location is outside the project area" },
      { id: "not_followed",    label: "The questionnaire wasn't followed" },
      { id: "not_genuine",     label: "Answers don't look genuine" },
      { id: "other",           label: "Something else" },
    ],
    noteLabel: `Note to ${enumeratorFirstName}`,
    defaultNote:
      "This visit was recorded in Hotoro South, outside our two LGAs. Was the location recorded incorrectly?",
    whatsNextTitle: "What happens next",
    whatsNextBody: `${enumeratorFirstName} has 3 days to reply. If you can't agree, either of you can ask the EnumConnect team to decide. You can still approve the other 39 responses.`,
    confirmLabel: "Reject response",
  };

  return (
    <RadioOptionModal
      open={open}
      data={data}
      onClose={onClose}
      onConfirm={onConfirm}
    />
  );
}
