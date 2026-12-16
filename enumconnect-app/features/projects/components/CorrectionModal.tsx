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
  /** TODO: connect API — submit correction request with reason + note */
  onConfirm: (reason: string, note: string) => void;
};

export function CorrectionModal({
  open,
  enumeratorFirstName,
  householdLabel,
  onClose,
  onConfirm,
}: Props) {
  const data: ActionModalData = {
    title: `Ask ${enumeratorFirstName} to fix ${householdLabel}?`,
    description: `The response goes back to ${enumeratorFirstName} with your note. He can correct it and send it again. It isn't rejected.`,
    radioLabel: "What needs fixing?",
    options: [
      { id: "wrong_answer",    label: "An answer looks wrong" },
      { id: "missing_answers", label: "Some answers are missing" },
      { id: "location",        label: "The location needs explaining" },
      { id: "other",           label: "Something else" },
    ],
    noteLabel: `Note to ${enumeratorFirstName}`,
    defaultNote: `Question 4 says "Borehole," but your note says "tap water." Please confirm and correct it.`,
    whatsNextTitle: "What happens next",
    whatsNextBody: `${enumeratorFirstName} has 2 days to send it again. You'll review it before payment is approved. You can approve the other 39 responses now.`,
    confirmLabel: "Send for correction",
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
