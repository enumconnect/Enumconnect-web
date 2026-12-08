"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { Researcher } from "../type";
import { createProjectAccess, profileProgress } from "../lib/profile";
import {
  profileDraftUpdatedEvent,
  readProfileDraft,
  type ResearcherProfileDraft,
} from "../lib/profileDraft";
import { CreateProjectButton } from "./CreateProjectButton";

export function ProfileAwareCreateProjectButton({
  researcher: initialResearcher,
  className,
  children,
}: {
  researcher: Researcher;
  className?: string;
  children?: ReactNode;
}) {
  const [researcher, setResearcher] = useState(initialResearcher);
  const [draftError, setDraftError] = useState("");

  useEffect(() => {
    let ignore = false;

    function applyDraft(draft: ResearcherProfileDraft) {
      if (ignore) return;
      setResearcher((current) => ({
        ...current,
        fullName: draft.fullName,
        email: draft.email,
        phone: draft.phone,
        institution: draft.institution,
        researchAreas: draft.researchAreas,
        fieldworkLocations: draft.fieldworkLocations,
        profile: draft.profile,
      }));
    }

    queueMicrotask(() => {
      if (ignore) return;
      try {
        const saved = readProfileDraft(initialResearcher.id);
        if (saved) applyDraft(saved);
      } catch (error) {
        setDraftError(
          error instanceof Error
            ? error.message
            : "Could not load the profile preview.",
        );
      }
    });

    const handleUpdate = (event: Event) => {
      const draft = (event as CustomEvent<ResearcherProfileDraft>).detail;
      if (draft) applyDraft(draft);
    };

    window.addEventListener(profileDraftUpdatedEvent, handleUpdate);
    return () => {
      ignore = true;
      window.removeEventListener(profileDraftUpdatedEvent, handleUpdate);
    };
  }, [initialResearcher]);

  const progress = profileProgress(researcher.profile);
  const access = createProjectAccess(researcher);

  return (
    <>
      {draftError && (
        <p
          role="alert"
          className="mb-0 rounded-lg bg-[#FDECEC] px-4 py-3 text-[13px] font-semibold text-[#B42318]"
        >
          {draftError}
        </p>
      )}
      <CreateProjectButton
        access={access}
        progress={progress}
        className={className}
      >
        {children}
      </CreateProjectButton>
    </>
  );
}
