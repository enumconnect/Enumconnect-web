"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import type { Researcher } from "../type";
import { profileProgress } from "../lib/profile";
import {
  getResearcherProfile,
  ResearcherProfileApiError,
  uploadResearcherProfilePhoto,
  updateResearcherProfile,
} from "../lib/researcherProfileApi";
import {
  createProfileDraft,
  createProfilePhotoPreview,
  type ResearcherProfileDraft,
} from "../lib/profileDraft";

export function useResearcherProfileForm(researcher: Researcher) {
  const [draft, setDraft] = useState(() => createProfileDraft(researcher));
  const [areaToAdd, setAreaToAdd] = useState("");
  const [locationToAdd, setLocationToAdd] = useState("");
  const [photoError, setPhotoError] = useState("");
  const [saveError, setSaveError] = useState("");
  const [saved, setSaved] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [saving, setSaving] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<File | null>(null);
  const [stagedPhotoPath, setStagedPhotoPath] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    async function loadProfile() {
      try {
        const { profile } = await getResearcherProfile();
        if (ignore) return;

        const fallback = createProfileDraft(researcher);
        setDraft({
          ...fallback,
          fullName: profile.fullName ?? fallback.fullName,
          email: profile.email ?? fallback.email,
          phone: profile.phone ?? fallback.phone,
          institution: profile.institution ?? "",
          researchAreas: profile.researchAreas,
          fieldworkLocations: profile.fieldworkLocations,
          profile: {
            department: profile.department,
            researchLevel: profile.researchLevel,
            shortBio: profile.bio,
            photoUrl: profile.photoUrl,
          },
        });
        setLoaded(true);
      } catch (error) {
        if (!ignore) {
          setSaveError(
            error instanceof Error ? error.message : "Could not load your profile.",
          );
        }
      }
    }

    void loadProfile();
    return () => {
      ignore = true;
    };
  }, [researcher]);

  const progress = profileProgress(draft.profile);

  function updateDraft(patch: Partial<ResearcherProfileDraft>) {
    setDraft((current) => ({ ...current, ...patch }));
    setSaved(false);
  }

  function updateProfile<K extends keyof ResearcherProfileDraft["profile"]>(
    key: K,
    value: ResearcherProfileDraft["profile"][K],
  ) {
    setDraft((current) => ({
      ...current,
      profile: { ...current.profile, [key]: value },
    }));
    setSaved(false);
  }

  function toggleArea(area: string) {
    updateDraft({
      researchAreas: draft.researchAreas.includes(area)
        ? draft.researchAreas.filter((item) => item !== area)
        : [...draft.researchAreas, area],
    });
  }

  function addArea() {
    const area = areaToAdd.trim();
    if (!area || draft.researchAreas.includes(area)) return;
    updateDraft({ researchAreas: [...draft.researchAreas, area] });
    setAreaToAdd("");
  }

  function addLocation() {
    const state = locationToAdd.trim();
    if (
      !state ||
      draft.fieldworkLocations.some(
        (location) => location.state.toLowerCase() === state.toLowerCase(),
      )
    ) {
      return;
    }

    updateDraft({
      fieldworkLocations: [...draft.fieldworkLocations, { state, lgas: [] }],
    });
    setLocationToAdd("");
  }

  function removeLocation(state: string) {
    updateDraft({
      fieldworkLocations: draft.fieldworkLocations.filter(
        (location) => location.state !== state,
      ),
    });
  }

  function handlePhoto(event: ChangeEvent<HTMLInputElement>) {
    setPhotoError("");
    const file = event.currentTarget.files?.[0];
    if (!file) return;
    if (!["image/jpeg", "image/png"].includes(file.type)) {
      setPhotoError("Choose a JPG or PNG image.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setPhotoError("Choose an image under 5 MB.");
      return;
    }

    void createProfilePhotoPreview(file)
      .then((preview) => {
        setSelectedPhoto(file);
        setStagedPhotoPath(null);
        updateProfile("photoUrl", preview);
      })
      .catch((error: unknown) => {
        setPhotoError(
          error instanceof Error
            ? error.message
            : "Could not read that image. Please try another file.",
        );
      });
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaveError("");
    setSaved(false);
    setSaving(true);
    try {
      let photoPath = stagedPhotoPath;
      if (selectedPhoto && !photoPath) {
        photoPath = await uploadResearcherProfilePhoto(selectedPhoto);
        setStagedPhotoPath(photoPath);
      }

      const { profile } = await updateResearcherProfile({
        institution: draft.institution,
        department: draft.profile.department,
        researchLevel: draft.profile.researchLevel,
        researchAreas: draft.researchAreas,
        fieldworkLocations: draft.fieldworkLocations,
        bio: draft.profile.shortBio,
        ...(photoPath ? { photoPath } : {}),
      });

      setDraft((current) => ({
        ...current,
        fullName: profile.fullName ?? current.fullName,
        email: profile.email ?? current.email,
        phone: profile.phone ?? current.phone,
        institution: profile.institution ?? "",
        researchAreas: profile.researchAreas,
        fieldworkLocations: profile.fieldworkLocations,
        profile: {
          department: profile.department,
          researchLevel: profile.researchLevel,
          shortBio: profile.bio,
          photoUrl: profile.photoUrl,
        },
      }));
      setSelectedPhoto(null);
      setStagedPhotoPath(null);
      setSaved(true);
    } catch (error) {
      const fieldErrors =
        error instanceof ResearcherProfileApiError
          ? Object.values(error.fields)
          : [];
      setSaveError(
        fieldErrors.length > 0
          ? fieldErrors.join(" ")
          : error instanceof Error
            ? error.message
            : "Could not save your profile.",
      );
    } finally {
      setSaving(false);
    }
  }

  return {
    draft,
    areaToAdd,
    setAreaToAdd,
    locationToAdd,
    setLocationToAdd,
    photoError,
    saveError,
    saved,
    loaded,
    saving,
    progress,
    updateDraft,
    updateProfile,
    toggleArea,
    addArea,
    addLocation,
    removeLocation,
    handlePhoto,
    save,
  };
}
