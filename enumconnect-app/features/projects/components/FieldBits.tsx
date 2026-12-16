"use client";

import { useId, type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";

const base =
  "w-full rounded-[var(--radius-md)] bg-[color:var(--color-bg-surface)] px-3 text-sm leading-5 text-[color:var(--color-text-primary)] outline-none placeholder:text-[color:var(--color-text-placeholder)]";

export const boxCls = (bad: boolean) =>
  `${base} ${
    bad
      ? "border-2 border-[color:var(--color-border-error)]"
      : "border border-[color:var(--color-border-default)] focus:border-2 focus:border-[color:var(--color-border-focus)]"
  }`;

const labelCls = "text-xs leading-4 font-bold text-[color:var(--color-text-primary)]";

export function Note({ error, hint, id }: { error?: string; hint?: string; id?: string }) {
  if (error)
    return (
      <span id={id} role="alert" className="text-xs leading-4 text-[color:var(--color-border-error)]">
        {error}
      </span>
    );
  if (hint)
    return (
      <span id={id} className="text-xs leading-4 text-[color:var(--color-text-secondary)]">
        {hint}
      </span>
    );
  return null;
}

type Common = { label: string; hint?: string; error?: string; optional?: boolean };

function Label({ htmlFor, label, optional }: { htmlFor: string; label: string; optional?: boolean }) {
  return (
    <label htmlFor={htmlFor} className={labelCls}>
      {label}
      {optional ? <span className="font-normal text-[color:var(--color-text-secondary)]"> (Optional)</span> : null}
    </label>
  );
}

export function InputField({
  label,
  hint,
  error,
  optional,
  prefix,
  ...rest
}: Common & { prefix?: string } & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id} label={label} optional={optional} />
      <div className="relative">
        {prefix ? (
          <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm text-[color:var(--color-text-secondary)]">{prefix}</span>
        ) : null}
        <input
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={`${id}-note`}
          className={`${boxCls(!!error)} h-11 ${prefix ? "pl-8" : ""}`}
          {...rest}
        />
      </div>
      <Note id={`${id}-note`} error={error} hint={hint} />
    </div>
  );
}

export function SelectField({
  label,
  hint,
  error,
  value,
  onChange,
  options,
  placeholder,
}: Common & { value: string; onChange: (v: string) => void; options: readonly string[]; placeholder: string }) {
  const id = useId();
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id} label={label} />
      <select
        id={id}
        value={value}
        aria-invalid={error ? true : undefined}
        aria-describedby={`${id}-note`}
        onChange={(e) => onChange(e.target.value)}
        className={`${boxCls(!!error)} h-11 ${value ? "" : "text-[color:var(--color-text-placeholder)]"}`}
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <Note id={`${id}-note`} error={error} hint={hint} />
    </div>
  );
}

export function AreaField({
  label,
  hint,
  error,
  ...rest
}: Common & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId();
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id} label={label} />
      <textarea
        id={id}
        rows={4}
        aria-invalid={error ? true : undefined}
        aria-describedby={`${id}-note`}
        className={`${boxCls(!!error)} resize-y py-3`}
        {...rest}
      />
      <Note id={`${id}-note`} error={error} hint={hint} />
    </div>
  );
}