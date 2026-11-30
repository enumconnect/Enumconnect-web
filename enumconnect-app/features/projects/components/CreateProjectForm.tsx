"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { getNigerianLgas, nigerianStates } from "@/features/auth/lib/nigerianLocations";

const fieldClass =
  "h-12 w-full rounded-[var(--radius-md)] border border-[color:var(--color-border-default)] bg-white px-3 text-sm text-[color:var(--color-text-primary)] outline-none focus:border-[color:var(--color-border-focus)]";

export function CreateProjectForm() {
  const router = useRouter();
  const [state, setState] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const lgas = state ? getNigerianLgas(state) : [];

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const form = new FormData(event.currentTarget);
      const body = {
        title: form.get("title"),
        description: form.get("description"),
        locationState: form.get("locationState"),
        locationLgas: form.getAll("locationLgas"),
        startDate: form.get("startDate"),
        endDate: form.get("endDate"),
        targetResponses: form.get("targetResponses"),
      };
      const response = await fetch("/api/researcher/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok) {
        setError(result?.error ?? "Could not create project. Try again.");
        return;
      }

      router.push(`/researcher/projects/${result.id}`);
      router.refresh();
    } catch {
      setError("Network problem. Check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={submit}
      className="grid gap-5 rounded-[24px] border border-[#D9DEE8] bg-white p-6 sm:p-8"
    >
      <label className="flex flex-col gap-2 text-sm font-bold text-[#1a1a1a]">
        Project title
        <input
          name="title"
          required
          maxLength={160}
          placeholder="e.g. Household water use survey"
          className={fieldClass}
        />
      </label>

      <label className="flex flex-col gap-2 text-sm font-bold text-[#1a1a1a]">
        What will the team do? (optional)
        <textarea
          name="description"
          maxLength={2000}
          rows={4}
          placeholder="Add a short description of the fieldwork."
          className="w-full rounded-[var(--radius-md)] border border-[color:var(--color-border-default)] bg-white px-3 py-3 text-sm outline-none focus:border-[color:var(--color-border-focus)]"
        />
      </label>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm font-bold text-[#1a1a1a]">
          State
          <select
            name="locationState"
            required
            value={state}
            onChange={(event) => setState(event.target.value)}
            className={fieldClass}
          >
            <option value="">Select state</option>
            {nigerianStates.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
        <label className="flex flex-col gap-2 text-sm font-bold text-[#1a1a1a]">
          LGAs (select one or more)
          <select
            name="locationLgas"
            required
            multiple
            disabled={!state}
            className={`${fieldClass} h-32 py-2`}
          >
            {lgas.map((lga) => <option key={lga} value={lga}>{lga}</option>)}
          </select>
          <span className="text-xs font-normal text-[#575757]">
            Hold Ctrl (Windows) or Command (Mac) to select more than one.
          </span>
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm font-bold text-[#1a1a1a]">
          Start date (optional)
          <input name="startDate" type="date" className={fieldClass} />
        </label>
        <label className="flex flex-col gap-2 text-sm font-bold text-[#1a1a1a]">
          End date (optional)
          <input name="endDate" type="date" className={fieldClass} />
        </label>
      </div>

      <label className="flex flex-col gap-2 text-sm font-bold text-[#1a1a1a]">
        Response target
        <input
          name="targetResponses"
          type="number"
          min={1}
          max={100000}
          required
          defaultValue={100}
          className={fieldClass}
        />
      </label>

      {error ? (
        <div role="alert" className="rounded-lg bg-[#FDECEC] px-4 py-3 text-sm font-semibold text-[#B42318]">
          {error}
        </div>
      ) : null}
      <div className="flex flex-wrap justify-end gap-3 border-t border-[#E4E8F0] pt-5">
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push("/researcher/projects")}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={submitting}>
          {submitting ? "Saving…" : "Save as draft"}
        </Button>
      </div>
    </form>
  );
}
