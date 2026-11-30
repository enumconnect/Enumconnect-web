"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { nigerianStates } from "@/features/auth/lib/nigerianLocations";
import { Button } from "@/components/ui/Button";
import { MeterBar } from "@/components/ui/MeterBar";
import { profileFieldLabels, profileProgress } from "../lib/profile";
import type { ProfileFields } from "../type";

type Props = {
  initialProfile: ProfileFields;
  email: string;
  phoneNumber: string | null;
};

const fieldClass =
  "h-11 w-full rounded-[var(--radius-md)] border border-[color:var(--color-border-default)] bg-white px-3 text-sm text-[color:var(--color-text-primary)] outline-none focus:border-[color:var(--color-border-focus)]";

export function ProfileEditForm({ initialProfile, email, phoneNumber }: Props) {
  const router = useRouter();
  const [profile, setProfile] = useState(initialProfile);
  const [photo, setPhoto] = useState<File | null>(null);
  const [preview, setPreview] = useState(initialProfile.photoUrl);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const progress = profileProgress({
    ...profile,
    photoUrl: photo ? "selected" : preview,
  });

  useEffect(() => {
    if (!preview?.startsWith("blob:")) return;
    return () => URL.revokeObjectURL(preview);
  }, [preview]);

  function update<K extends keyof ProfileFields>(key: K, value: ProfileFields[K]) {
    setProfile((current) => ({ ...current, [key]: value }));
  }

  function choosePhoto(event: ChangeEvent<HTMLInputElement>) {
    const selected = event.target.files?.[0] ?? null;
    setPhoto(selected);
    setPreview(selected ? URL.createObjectURL(selected) : initialProfile.photoUrl);
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const body = new FormData(event.currentTarget);
      const response = await fetch("/api/researcher/profile", {
        method: "PATCH",
        body,
      });
      if (!response.ok) {
        const result = await response.json().catch(() => null);
        setError(result?.error ?? "Could not save your profile. Try again.");
        return;
      }

      router.push("/researcher/dashboard");
      router.refresh();
    } catch {
      setError("Network problem. Check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(260px,0.9fr)]">
      <form
        onSubmit={save}
        className="overflow-hidden rounded-[24px] border border-[#D9DEE8] bg-white"
      >
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-5">
            <div className="grid size-20 shrink-0 place-items-center overflow-hidden rounded-full border border-dashed border-[#A9B2D8] bg-[#F1F1FF]">
              {preview ? (
                <Image
                  src={preview}
                  alt="Profile photo preview"
                  width={80}
                  height={80}
                  unoptimized
                  className="size-full object-cover"
                />
              ) : (
                <span aria-hidden="true" className="text-2xl text-[#000080]">+</span>
              )}
            </div>
            <div>
              <label className="block text-sm font-bold text-[#1a1a1a]" htmlFor="photo">
                Profile photo
              </label>
              <p className="mb-3 mt-1 text-xs text-[#575757]">
                JPG, PNG, or WebP. Maximum 5 MB.
              </p>
              <input
                id="photo"
                name="photo"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={choosePhoto}
                className="block max-w-full text-xs text-[#424242] file:mr-3 file:rounded-lg file:border-0 file:bg-[#EEF0FF] file:px-3 file:py-2 file:font-bold file:text-[#000080]"
              />
            </div>
          </div>

          <section className="mt-8 border-t border-[#E4E8F0] pt-6">
            <h2 className="m-0 text-lg font-extrabold text-[#000080]">Your details</h2>
            <p className="mb-4 mt-1 text-xs text-[#575757]">
              Phone number is optional and is not required to complete your profile.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-2 text-sm font-bold text-[#1a1a1a]">
                Email address
                <input value={email} readOnly className={`${fieldClass} bg-[#F8F9FB]`} />
              </label>
              <label className="flex flex-col gap-2 text-sm font-bold text-[#1a1a1a]">
                Phone number (optional)
                <input
                  value={phoneNumber ?? "Not provided"}
                  readOnly
                  className={`${fieldClass} bg-[#F8F9FB]`}
                />
              </label>
            </div>
          </section>

          <section className="mt-8 border-t border-[#E4E8F0] pt-6">
            <h2 className="m-0 text-lg font-extrabold text-[#000080]">Your research</h2>
            <div className="mt-4 grid gap-4">
              <label className="flex flex-col gap-2 text-sm font-bold text-[#1a1a1a]">
                Institution or organisation (optional)
                <input
                  name="institution"
                  maxLength={200}
                  value={profile.institution ?? ""}
                  onChange={(event) => update("institution", event.target.value)}
                  className={fieldClass}
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-bold text-[#1a1a1a]">
                Research area
                <input
                  name="researchArea"
                  required
                  maxLength={160}
                  value={profile.researchArea ?? ""}
                  onChange={(event) => update("researchArea", event.target.value)}
                  className={fieldClass}
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-bold text-[#1a1a1a]">
                Department
                <input
                  name="department"
                  required
                  maxLength={120}
                  value={profile.department ?? ""}
                  onChange={(event) => update("department", event.target.value)}
                  className={fieldClass}
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-bold text-[#1a1a1a]">
                Research level
                <select
                  name="researchLevel"
                  required
                  value={profile.researchLevel ?? ""}
                  onChange={(event) => update("researchLevel", event.target.value || null)}
                  className={fieldClass}
                >
                  <option value="">Select research level</option>
                  {["Undergraduate", "Postgraduate", "Lecturer", "Researcher", "Other"].map((level) => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
              </label>
              <label className="flex flex-col gap-2 text-sm font-bold text-[#1a1a1a]">
                Where you run fieldwork (optional)
                <select
                  name="fieldworkStates"
                  multiple
                  value={profile.fieldworkStates}
                  onChange={(event) => update(
                    "fieldworkStates",
                    Array.from(event.currentTarget.selectedOptions, (option) => option.value),
                  )}
                  className={`${fieldClass} h-32 py-2`}
                >
                  {nigerianStates.map((state) => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
                <span className="text-xs font-normal text-[#575757]">
                  Hold Ctrl (Windows) or Command (Mac) to select more than one.
                </span>
              </label>
            </div>
          </section>

          <section className="mt-8 border-t border-[#E4E8F0] pt-6">
            <label className="flex flex-col gap-2 text-sm font-bold text-[#1a1a1a]">
              Short bio
              <textarea
                name="shortBio"
                required
                maxLength={300}
                rows={5}
                value={profile.shortBio ?? ""}
                onChange={(event) => update("shortBio", event.target.value)}
                className="w-full rounded-[var(--radius-md)] border border-[color:var(--color-border-default)] bg-white px-3 py-2 text-sm outline-none focus:border-[color:var(--color-border-focus)]"
              />
              <span className="text-right text-xs font-normal text-[#575757]">
                {(profile.shortBio ?? "").length} / 300
              </span>
            </label>
          </section>
          {error ? (
            <div role="alert" className="mt-5 rounded-lg bg-[#FDECEC] px-4 py-3 text-sm font-semibold text-[#B42318]">
              {error}
            </div>
          ) : null}
        </div>

        <div className="flex justify-end gap-4 border-t border-[#E4E8F0] px-6 py-5 sm:px-8">
          <Link href="/researcher/dashboard" className="self-center text-sm font-bold text-[#000080]">
            Cancel
          </Link>
          <Button type="submit" disabled={submitting}>
            {submitting ? "Saving…" : "Save changes"}
          </Button>
        </div>
      </form>

      <aside className="grid gap-4">
        <section className="rounded-[20px] border border-[#D9DEE8] bg-white p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="m-0 font-extrabold text-[#000080]">Your profile</h2>
            <span className="font-bold text-[#1B6A40]">{progress.percent}%</span>
          </div>
          <MeterBar value={progress.percent} label="Profile completeness" className="mt-3" />
          <p className="mb-3 mt-3 text-xs text-[#575757]">
            {progress.complete
              ? "Your profile is complete."
              : `${progress.missing.length + (progress.baseComplete ? 0 : 1)} things left to reach 100%.`}
          </p>
          <ul className="m-0 grid list-none gap-2 p-0 text-sm">
            {!progress.baseComplete ? <li>Research area</li> : null}
            {progress.missing.map((field) => (
              <li key={field}>{profileFieldLabels[field]}</li>
            ))}
          </ul>
        </section>
        <section className="rounded-[20px] bg-[#E3F5EB] p-5 text-sm text-[#315D45]">
          Your email and optional phone number are private. Enumerators see your
          name, institution, department, research area, bio, and profile photo.
        </section>
      </aside>
    </div>
  );
}
