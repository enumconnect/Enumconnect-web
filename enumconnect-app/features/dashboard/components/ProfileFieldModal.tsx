"use client";

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Camera, X } from "lucide-react";
import type { ProfileFields, Researcher } from "../type";
import {
  createProfileDraft,
  createProfilePhotoPreview,
  readProfileDraft,
  saveProfileDraft,
} from "../lib/profileDraft";

type Field = keyof ProfileFields;
type Props = {
  open: boolean;
  field: Field | null;
  researcher: Researcher;
  onClose: () => void;
};

const titles: Record<Field, string> = {
  department: "Add your department",
  researchLevel: "Add your research level",
  shortBio: "Add a short bio",
  photoUrl: "Add a profile photo",
};

const levels = ["Undergraduate", "Postgraduate", "Lecturer", "Researcher", "Other"];

export function ProfileFieldModal({ open, field, researcher, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [value, setValue] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    if (!open || !field) return;
    let ignore = false;
    queueMicrotask(() => {
      if (ignore) return;
      try {
        const saved =
          readProfileDraft(researcher.id) ?? createProfileDraft(researcher);
        setValue(saved.profile[field] ?? "");
        setPhoto(field === "photoUrl" ? saved.profile.photoUrl : null);
        setError("");
      } catch (caught) {
        setError(
          caught instanceof Error
            ? caught.message
            : "Could not load this profile field.",
        );
      }
    });
    return () => {
      ignore = true;
    };
  }, [field, open, researcher]);

  function readPhoto(event: ChangeEvent<HTMLInputElement>) {
    setError("");
    const file = event.currentTarget.files?.[0];
    if (!file) return;
    if (!["image/jpeg", "image/png"].includes(file.type)) {
      setError("Choose a JPG or PNG image.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("Choose an image under 5 MB.");
      return;
    }
    void createProfilePhotoPreview(file)
      .then(setPhoto)
      .catch((caught: unknown) => {
        setError(
          caught instanceof Error
            ? caught.message
            : "Could not read that image. Please try another file.",
        );
      });
  }

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!field) return;
    setError("");
    try {
      const draft = readProfileDraft(researcher.id) ?? createProfileDraft(researcher);
      const nextValue = field === "photoUrl" ? photo : value.trim() || null;
      saveProfileDraft(researcher.id, {
        ...draft,
        profile: { ...draft.profile, [field]: nextValue },
      });
      onClose();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save this profile preview.");
    }
  }

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      aria-labelledby="profile-field-title"
      className="m-auto w-[min(calc(100%-32px),440px)] rounded-[22px] bg-white p-0 backdrop:bg-black/40"
    >
      {field && (
        <form onSubmit={save} className="relative p-6 sm:p-7">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-5 top-5 text-[#424242] hover:text-[#000080]"
          >
            <X size={21} />
          </button>
          <h2 id="profile-field-title" className="m-0 pr-8 text-[20px] font-extrabold text-[#000080]">
            {titles[field]}
          </h2>
          <p className="mb-5 mt-1 text-[13px] text-[#575757]">
            {field === "shortBio" || field === "photoUrl"
              ? "Enumerators see this before they apply to your projects."
              : "Shown on your profile and on your projects."}
          </p>

          {field === "department" && (
            <label className="grid gap-2 text-[13px] font-bold text-[#333]">
              Department
              <input
                autoFocus
                value={value}
                onChange={(event) => setValue(event.target.value)}
                placeholder="e.g. Public Health"
                className="h-11 rounded-lg border border-[#D3D3D3] px-3 text-[15px] font-normal outline-none focus:border-[#000080] focus:ring-1 focus:ring-[#000080]"
              />
            </label>
          )}

          {field === "researchLevel" && (
            <fieldset className="grid gap-2 border-0 p-0">
              <legend className="mb-2 text-[13px] font-bold text-[#333]">Research level</legend>
              {levels.map((level) => (
                <label key={level} className="flex cursor-pointer items-center gap-3 rounded-lg border border-[#D3D3D3] px-3 py-2.5 text-[14px] text-[#575757]">
                  <input
                    type="radio"
                    name="research-level-modal"
                    value={level}
                    checked={value === level}
                    onChange={() => setValue(level)}
                    className="h-4 w-4 accent-[#000080]"
                  />
                  {level}
                </label>
              ))}
            </fieldset>
          )}

          {field === "shortBio" && (
            <>
              <label className="grid gap-2 text-[13px] font-bold text-[#333]">
                Short bio
                <textarea
                  autoFocus
                  value={value}
                  onChange={(event) => setValue(event.target.value.slice(0, 300))}
                  placeholder="e.g. Postgraduate researcher in public health, studying maternal health and access to care in South-East Nigeria."
                  className="min-h-24 resize-y rounded-lg border border-[#D3D3D3] p-3 text-[14px] font-normal leading-5 outline-none focus:border-[#000080] focus:ring-1 focus:ring-[#000080]"
                />
              </label>
              <p className="mb-0 mt-1 text-right text-[11px] text-[#777]">{value.length} / 300</p>
            </>
          )}

          {field === "photoUrl" && (
            <div className="grid justify-items-center gap-4">
              <span className="grid h-24 w-24 place-items-center overflow-hidden rounded-full border-2 border-dashed border-[#000080] bg-[#F1F1FF] text-[#000080]">
                {photo ? (
                  // Data URLs are generated locally from the selected photo.
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={photo} alt="Selected profile preview" className="h-full w-full object-cover" />
                ) : (
                  <Camera size={26} />
                )}
              </span>
              <p className="m-0 text-center text-[12px] leading-5 text-[#575757]">
                A clear photo of your face helps enumerators recognise you. JPG or PNG, up to 5 MB.
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                <PhotoButton label="Upload photo" onChange={readPhoto} />
                <PhotoButton label="Take a photo" onChange={readPhoto} capture />
              </div>
            </div>
          )}

          {error && <p role="alert" className="mb-0 mt-4 text-[13px] font-semibold text-[#B42318]">{error}</p>}
          <div className="mt-6 flex justify-end gap-2">
            <button type="button" onClick={onClose} className="rounded-lg border border-[#C7C7C7] px-4 py-2.5 text-[13px] font-bold text-[#424242]">
              Cancel
            </button>
            <button type="submit" className="rounded-lg bg-[#000080] px-5 py-2.5 text-[13px] font-bold text-white">
              Save
            </button>
          </div>
        </form>
      )}
    </dialog>
  );
}

function PhotoButton({
  label,
  onChange,
  capture,
}: {
  label: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  capture?: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className={`inline-flex h-9 items-center rounded-lg border px-3 text-[12px] font-bold ${capture ? "border-[#D3D3D3] text-[#424242]" : "border-[#000080] bg-[#000080] text-white"}`}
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
