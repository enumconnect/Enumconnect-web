"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Camera, Check, ChevronDown, Plus, X } from "lucide-react";
import { nigerianUniversities } from "@/features/auth/data/nigerianUniversities";
import { MeterBar } from "@/components/ui/MeterBar";
import type { Researcher } from "../type";
import { profileProgress } from "../lib/profile";
import {
  createProfileDraft,
  createProfilePhotoPreview,
  readProfileDraft,
  saveProfileDraft,
  type ResearcherProfileDraft,
} from "../lib/profileDraft";

const levels = ["Undergraduate", "Postgraduate", "Lecturer", "Researcher", "Other"];
const areas = ["Public health", "Maternal health", "Education", "Agriculture"];
const inputClass =
  "h-11 w-full rounded-lg border border-[#D3D3D3] bg-white px-3 text-[15px] text-[#424242] outline-none focus:border-[#000080] focus:ring-1 focus:ring-[#000080]";

type Props = { researcher: Researcher };

export function ProfileEditor({ researcher }: Props) {
  const [draft, setDraft] = useState(() => createProfileDraft(researcher));
  const [areaToAdd, setAreaToAdd] = useState("");
  const [locationToAdd, setLocationToAdd] = useState("");
  const [photoError, setPhotoError] = useState("");
  const [saveError, setSaveError] = useState("");
  const [saved, setSaved] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let ignore = false;
    queueMicrotask(() => {
      if (ignore) return;
      try {
        const savedDraft = readProfileDraft(researcher.id);
        if (savedDraft) setDraft(savedDraft);
        setLoaded(true);
      } catch (error) {
        setSaveError(
          error instanceof Error ? error.message : "Could not load the profile preview.",
        );
        setLoaded(true);
      }
    });
    return () => {
      ignore = true;
    };
  }, [researcher.id]);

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
    const location = locationToAdd.trim();
    if (!location || draft.fieldworkLocations.includes(location)) return;
    updateDraft({ fieldworkLocations: [...draft.fieldworkLocations, location] });
    setLocationToAdd("");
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
      .then((preview) => updateProfile("photoUrl", preview))
      .catch((error: unknown) => {
        setPhotoError(
          error instanceof Error
            ? error.message
            : "Could not read that image. Please try another file.",
        );
      });
  }

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaveError("");
    try {
      saveProfileDraft(researcher.id, draft);
      setSaved(true);
    } catch (error) {
      setSaveError(
        error instanceof Error ? error.message : "Could not save the profile preview.",
      );
    }
  }

  return (
    <>
      <Link
        href="/researcher/dashboard"
        className="text-[14px] font-bold text-[#000080] hover:underline"
      >
        ← My profile
      </Link>
      <h1 className="mb-1 mt-5 text-[clamp(28px,4vw,36px)] font-extrabold leading-tight text-[#000080]">
        Complete your profile
      </h1>
      <p className="m-0 text-[15px] text-[#575757]">
        Enumerators see this before they apply to your projects. It only takes a few minutes.
      </p>

      <div className="mt-7 grid items-start gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(250px,0.95fr)]">
        <form
          onSubmit={save}
          className="overflow-hidden rounded-[22px] border border-[#E0E2E6] bg-white"
        >
          <div className="p-5 sm:p-7">
            <section className="flex flex-wrap items-center gap-5 border-b border-[#ECECEC] pb-6">
              <span className="relative grid h-20 w-20 shrink-0 place-items-center rounded-full border-2 border-dashed border-[#BFC5FF] bg-[#F3F3FF] text-[#000080]">
                {draft.profile.photoUrl ? (
                  <Image
                    src={draft.profile.photoUrl}
                    alt="Profile photo preview"
                    width={80}
                    height={80}
                    unoptimized
                    className="h-full w-full rounded-full object-cover"
                  />
                ) : (
                  <Camera size={24} aria-hidden="true" />
                )}
              </span>
              <div>
                <h2 className="m-0 text-[16px] font-bold text-[#1a1a1a]">
                  Profile photo <OptionalTag />
                </h2>
                <p className="mb-3 mt-1 max-w-[390px] text-[13px] leading-5 text-[#575757]">
                  A clear photo of your face helps enumerators recognise you. JPG or PNG, up to 5 MB.
                </p>
                <div className="flex flex-wrap gap-2">
                  <PhotoInput onChange={handlePhoto} label="Upload photo" />
                  <PhotoInput onChange={handlePhoto} label="Take a photo" capture />
                </div>
                {photoError && (
                  <p className="mb-0 mt-2 text-[13px] font-semibold text-[#B42318]" role="alert">
                    {photoError}
                  </p>
                )}
              </div>
            </section>

            <section className="border-b border-[#ECECEC] py-6">
              <SectionHeading
                title="Your details"
                hint="From your sign-up. Email and phone changes need a new code."
              />
              <div className="mt-4 grid gap-4">
                <label className="grid gap-1.5 text-[13px] font-semibold text-[#333]">
                  Full name
                  <input
                    className={inputClass}
                    value={draft.fullName}
                    onChange={(event) => updateDraft({ fullName: event.target.value })}
                    required
                  />
                </label>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-1.5 text-[13px] font-semibold text-[#333]">
                    Email address
                    <span className="relative">
                      <input className={inputClass} value={draft.email} readOnly />
                      {researcher.emailVerified && (
                        <VerifiedTag className="absolute right-2 top-1/2 -translate-y-1/2" />
                      )}
                    </span>
                  </label>
                  <label className="grid gap-1.5 text-[13px] font-semibold text-[#333]">
                    Phone number
                    <span className="relative">
                      <input className={inputClass} value={draft.phone} readOnly />
                      {researcher.phoneVerified && (
                        <VerifiedTag className="absolute right-2 top-1/2 -translate-y-1/2" />
                      )}
                    </span>
                  </label>
                </div>
              </div>
            </section>

            <section className="border-b border-[#ECECEC] py-6">
              <SectionHeading title="Your research" hint="Shown on your profile and on your projects." />
              <div className="mt-4 grid gap-4">
                <label className="grid gap-1.5 text-[13px] font-semibold text-[#333]">
                  Institution or organisation
                  <span className="relative">
                    <select
                      className={`${inputClass} appearance-none pr-9`}
                      value={draft.institution}
                      onChange={(event) => updateDraft({ institution: event.target.value })}
                    >
                      <option value="">Select your institution</option>
                      {nigerianUniversities.map((institution) => (
                        <option key={institution} value={institution}>
                          {institution}
                        </option>
                      ))}
                      <option value="Other">Other</option>
                    </select>
                    <ChevronDown
                      size={16}
                      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#575757]"
                    />
                  </span>
                </label>

                <label className="grid gap-1.5 text-[13px] font-semibold text-[#333]">
                  Department <OptionalTag />
                  <input
                    className={inputClass}
                    placeholder="e.g. Public Health"
                    value={draft.profile.department ?? ""}
                    onChange={(event) => updateProfile("department", event.target.value || null)}
                  />
                </label>

                <fieldset className="grid gap-2 border-0 p-0">
                  <legend className="text-[13px] font-semibold text-[#333]">
                    Research level <OptionalTag />
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {levels.map((level) => (
                      <label
                        key={level}
                        className={`flex h-9 cursor-pointer items-center gap-2 rounded-lg border px-3 text-[13px] ${
                          draft.profile.researchLevel === level
                            ? "border-[#000080] bg-[#F1F1FF] text-[#000080]"
                            : "border-[#D9DEE8] text-[#575757]"
                        }`}
                      >
                        <input
                          type="radio"
                          name="research-level"
                          value={level}
                          checked={draft.profile.researchLevel === level}
                          onChange={() => updateProfile("researchLevel", level)}
                          className="accent-[#000080]"
                        />
                        {level}
                      </label>
                    ))}
                  </div>
                </fieldset>

                <fieldset className="grid gap-2 border-0 p-0">
                  <legend className="text-[13px] font-semibold text-[#333]">
                    Research areas
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {areas.map((area) => (
                      <button
                        key={area}
                        type="button"
                        onClick={() => toggleArea(area)}
                        aria-pressed={draft.researchAreas.includes(area)}
                        className={`rounded-full border px-3 py-1.5 text-[13px] ${
                          draft.researchAreas.includes(area)
                            ? "border-[#000080] bg-[#F1F1FF] font-bold text-[#000080]"
                            : "border-[#D9DEE8] text-[#575757]"
                        }`}
                      >
                        {draft.researchAreas.includes(area) ? "✓ " : ""}
                        {area}
                      </button>
                    ))}
                    {draft.researchAreas
                      .filter((area) => !areas.includes(area))
                      .map((area) => (
                        <button
                          key={area}
                          type="button"
                          onClick={() => toggleArea(area)}
                          className="rounded-full border border-[#000080] bg-[#F1F1FF] px-3 py-1.5 text-[13px] font-bold text-[#000080]"
                        >
                          ✓ {area}
                        </button>
                      ))}
                  </div>
                  <div className="flex gap-2">
                    <input
                      className={inputClass}
                      value={areaToAdd}
                      onChange={(event) => setAreaToAdd(event.target.value)}
                      placeholder="Add another research area"
                      aria-label="Add another research area"
                    />
                    <button
                      type="button"
                      onClick={addArea}
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#D9DEE8] px-3 text-[13px] font-bold text-[#000080]"
                    >
                      <Plus size={14} /> Add
                    </button>
                  </div>
                </fieldset>

                <fieldset className="grid gap-2 border-0 p-0">
                  <legend className="text-[13px] font-semibold text-[#333]">
                    Where you run fieldwork <span className="font-normal text-[#777]">Optional</span>
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {draft.fieldworkLocations.map((location) => (
                      <span
                        key={location}
                        className="inline-flex items-center gap-1 rounded-full border border-[#D9DEE8] px-3 py-1.5 text-[13px] text-[#424242]"
                      >
                        {location}
                        <button
                          type="button"
                          aria-label={`Remove ${location}`}
                          onClick={() =>
                            updateDraft({
                              fieldworkLocations: draft.fieldworkLocations.filter(
                                (item) => item !== location,
                              ),
                            })
                          }
                        >
                          <X size={13} />
                        </button>
                      </span>
                    ))}
                    <div className="flex min-w-[220px] flex-1 gap-2">
                      <input
                        className={inputClass}
                        value={locationToAdd}
                        onChange={(event) => setLocationToAdd(event.target.value)}
                        placeholder="Add a state"
                        aria-label="Add a fieldwork location"
                      />
                      <button
                        type="button"
                        onClick={addLocation}
                        className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#D9DEE8] px-3 text-[13px] font-bold text-[#000080]"
                      >
                        <Plus size={14} /> Add
                      </button>
                    </div>
                  </div>
                </fieldset>
              </div>
            </section>

            <section className="pt-6">
              <SectionHeading title="About you" />
              <label className="mt-4 grid gap-1.5 text-[13px] font-semibold text-[#333]">
                Short bio <OptionalTag />
                <textarea
                  className="min-h-28 resize-y rounded-lg border border-[#D3D3D3] p-3 text-[14px] leading-5 text-[#424242] outline-none focus:border-[#000080] focus:ring-1 focus:ring-[#000080]"
                  maxLength={300}
                  placeholder="e.g. Postgraduate researcher in public health, studying maternal health and access to care in South-East Nigeria."
                  value={draft.profile.shortBio ?? ""}
                  onChange={(event) =>
                    updateProfile("shortBio", event.target.value || null)
                  }
                />
              </label>
              <p className="mb-0 mt-1 text-right text-[12px] text-[#777]">
                {(draft.profile.shortBio ?? "").length} / 300
              </p>
            </section>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#ECECEC] px-5 py-4 sm:px-7">
            <p className="m-0 max-w-lg text-[12px] leading-5 text-[#68716d]">
              Preview mode: changes are saved in this browser tab only until profile saving is connected.
            </p>
            <div className="ml-auto flex items-center gap-4">
              <Link
                href="/researcher/dashboard"
                className="text-[14px] font-bold text-[#000080] hover:underline"
              >
                Cancel
              </Link>
              <button
                type="submit"
                disabled={!loaded}
                className="rounded-lg bg-[#000080] px-6 py-3 text-[14px] font-bold text-white hover:bg-[#17179b] disabled:opacity-50"
              >
                Save changes
              </button>
            </div>
          </div>
          {saved && (
            <p className="m-0 border-t border-[#BFE3CF] bg-[#E8F5EE] px-5 py-3 text-[13px] font-semibold text-[#1B6A40]" role="status">
              Profile preview saved for this browser tab.
            </p>
          )}
          {saveError && (
            <p className="m-0 border-t border-[#F3C4C4] bg-[#FDECEC] px-5 py-3 text-[13px] font-semibold text-[#B42318]" role="alert">
              {saveError}
            </p>
          )}
        </form>

        <aside className="grid gap-4">
          <section className="rounded-[20px] border border-[#E0E2E6] bg-white p-5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="m-0 text-[17px] font-extrabold text-[#000080]">
                Your profile
              </h2>
              <span className="text-[14px] font-bold text-[#1B6A40]">
                {progress.percent}%
              </span>
            </div>
            <MeterBar value={progress.percent} label="Profile completeness" className="mt-3" />
            <p className="mb-3 mt-3 text-[12px] text-[#575757]">
              {progress.missing.length} things left to reach 100%
            </p>
            <ul className="m-0 grid list-none gap-2.5 p-0 text-[13px]">
              <ProgressRow done>Email, name and phone</ProgressRow>
              <ProgressRow done={Boolean(draft.institution)}>Institution</ProgressRow>
              <ProgressRow done={draft.researchAreas.length > 0}>Research area</ProgressRow>
              {progress.missing.map((field) => (
                <ProgressRow key={field} done={false}>
                  {field === "photoUrl" ? "Profile photo" : field === "shortBio" ? "Short bio" : field === "researchLevel" ? "Research level" : "Department"}
                </ProgressRow>
              ))}
            </ul>
          </section>
          <section className="rounded-[20px] bg-[#E2F4EB] p-5">
            <h2 className="m-0 text-[15px] font-bold text-[#1B6A40]">
              Your phone and email stay private
            </h2>
            <p className="mb-0 mt-2 text-[13px] leading-5 text-[#575757]">
              Enumerators see your name, institution, department, research areas and bio.
            </p>
          </section>
        </aside>
      </div>
    </>
  );
}

function SectionHeading({ title, hint }: { title: string; hint?: string }) {
  return (
    <div>
      <h2 className="m-0 text-[16px] font-extrabold text-[#000080]">{title}</h2>
      {hint && <p className="mb-0 mt-1 text-[12px] text-[#777]">{hint}</p>}
    </div>
  );
}

function OptionalTag() {
  return (
    <span className="ml-1 rounded-full bg-[#FFF6D8] px-2 py-0.5 text-[10px] font-bold text-[#6D5B1D]">
      To add
    </span>
  );
}

function VerifiedTag({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full bg-[#E3F5EB] px-2 py-1 text-[10px] font-bold text-[#1B6A40] ${className}`}>
      <Check size={11} strokeWidth={3} /> Verified
    </span>
  );
}

function PhotoInput({
  onChange,
  label,
  capture,
}: {
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  label: string;
  capture?: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className={`inline-flex h-9 items-center rounded-lg border px-3 text-[12px] font-bold ${capture ? "border-[#000080] text-[#000080]" : "border-[#000080] bg-[#000080] text-white"}`}
      >
        {label}
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png"
        capture={capture ? "user" : undefined}
        onChange={(event) => {
          onChange(event);
          event.currentTarget.value = "";
        }}
        className="sr-only"
        aria-label={label}
      />
    </>
  );
}

function ProgressRow({
  done = true,
  children,
}: {
  done?: boolean;
  children: React.ReactNode;
}) {
  return (
    <li className="flex items-center gap-2 text-[#424242]">
      <span className={`grid h-4 w-4 place-items-center rounded-full ${done ? "bg-[#2F9D63] text-white" : "border border-[#E5A100]"}`}>
        {done && <Check size={10} strokeWidth={3} />}
      </span>
      {children}
    </li>
  );
}
