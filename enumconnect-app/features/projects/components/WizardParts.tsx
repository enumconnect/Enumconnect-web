import type { ChangeEvent, ReactNode } from "react";
import { formatNaira, projectCost } from "@/features/projects/lib/cost";

export const labelCls = "text-sm leading-5 font-bold text-[color:var(--color-text-primary)]";
export const noteCls = "text-xs leading-4 font-semibold";
export const redText = "text-[color:var(--color-border-error)]";
export const grayText = "text-[color:var(--color-text-secondary)]";
export const boxOk =
  "border-[color:var(--color-border-default)] focus-within:border-[color:var(--color-border-focus)] focus-within:ring-1 focus-within:ring-[color:var(--color-border-focus)]";
export const boxBad = "border-[color:var(--color-border-error)] ring-1 ring-[color:var(--color-border-error)]";
export const boxBase = "w-full rounded-[var(--radius-md)] border bg-[color:var(--color-bg-surface)] text-base ";
export const card = "rounded-xl border border-[color:var(--color-border)] bg-[color:var(--color-bg-surface)]";

export function Msg({ error, hint }: { error?: string; hint?: ReactNode }) {
  if (error)
    return (
      <span role="alert" className={`${noteCls} ${redText}`}>
        {error}
      </span>
    );
  return hint ? <span className={`${noteCls} ${grayText}`}>{hint}</span> : null;
}

export function Icon({ children, size = 20 }: { children: ReactNode; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
      {children}
    </svg>
  );
}

const Chevron = () => (
  <Icon>
    <path d="M5.5 8l4.5 4.5L14.5 8" />
  </Icon>
);

export function SelectBox({
  label,
  value,
  onChange,
  options,
  placeholder,
  error,
  disabled,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly string[];
  placeholder: string;
  error?: string;
  disabled?: boolean;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className={labelCls}>{label}</span>
      <span className="relative">
        <select
          value={value}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={error ? true : undefined}
          className={`${boxBase}h-11 appearance-none px-3 pr-10 outline-none disabled:opacity-60 ${
            value ? "text-[color:var(--color-text-primary)]" : "text-[color:var(--color-text-placeholder)]"
          } ${error ? boxBad : boxOk}`}
        >
          <option value="">{placeholder}</option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-[color:var(--color-text-body)]">
          <Chevron />
        </span>
      </span>
      <Msg error={error} />
    </label>
  );
}

export function TextArea({
  label,
  value,
  onChange,
  maxLength,
  error,
  hint,
}: {
  label: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLTextAreaElement>) => void;
  maxLength: number;
  error?: string;
  hint: string;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className={labelCls}>{label}</span>
      <textarea
        rows={4}
        value={value}
        maxLength={maxLength}
        onChange={onChange}
        aria-invalid={error ? true : undefined}
        className={`${boxBase}min-h-[112px] resize-y px-3 py-3 outline-none ${error ? boxBad : boxOk}`}
      />
      <Msg error={error} hint={hint} />
    </label>
  );
}

export function LgaPicker({
  lgas,
  options,
  onAdd,
  onRemove,
  disabled,
  error,
}: {
  lgas: string[];
  options: readonly string[];
  onAdd: (lga: string) => void;
  onRemove: (lga: string) => void;
  disabled: boolean;
  error?: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <span className={labelCls}>LGAs</span>
      <div className={`${boxBase}flex min-h-11 flex-wrap items-center gap-2 px-2 py-1.5 ${error ? boxBad : boxOk}`}>
        {lgas.map((lga) => (
          <span key={lga} className="inline-flex items-center gap-1 rounded-full bg-[color:var(--color-bg-selected)] py-1 pr-1 pl-3 text-xs font-semibold text-[color:var(--color-text-link)]">
            {lga}
            <button type="button" onClick={() => onRemove(lga)} aria-label={`Remove ${lga}`} className="grid size-5 place-items-center rounded-full">
              <Icon size={12}>
                <path d="M5 5l10 10M15 5L5 15" />
              </Icon>
            </button>
          </span>
        ))}
        <select
          aria-label="Add LGA"
          value=""
          disabled={disabled}
          onChange={(e) => e.target.value && onAdd(e.target.value)}
          className="min-w-[96px] flex-1 bg-transparent text-sm text-[color:var(--color-text-placeholder)] outline-none"
        >
          <option value="">{disabled ? "Choose a state first" : "Add LGA"}</option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </div>
      <Msg error={error} />
    </div>
  );
}

export function Section({ title, note, children }: { title: string; note: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <div>
        <div role="heading" aria-level={3} className="text-base leading-6 font-bold text-[color:var(--color-text-primary)]">
          {title}
        </div>
        <p className={`text-xs leading-4 ${grayText}`}>{note}</p>
      </div>
      {children}
    </section>
  );
}

export function CostCard({ enumerators, pay }: { enumerators: number; pay: number }) {
  const cost = pay > 0 ? projectCost(enumerators, pay) : null;
  const row = "flex flex-wrap justify-between gap-x-3 gap-y-1 text-xs leading-4 text-[color:var(--color-text-body)]";
  return (
    <div className={`${card} p-5`}>
      <div className="text-xs leading-4 font-bold text-[color:var(--color-text-primary)]">Cost estimate</div>
      {cost ? (
        <div className="mt-3 flex flex-col gap-2">
          <div className={row}>
            <span>
              {enumerators} enumerator{enumerators === 1 ? "" : "s"} × {formatNaira(pay)}
            </span>
            <span className="font-semibold">{formatNaira(cost.fieldwork)}</span>
          </div>
          <div className={row}>
            <span>Service fee (10%)</span>
            <span className="font-semibold">{formatNaira(cost.fee)}</span>
          </div>
          <div className={`${row} border-t border-[color:var(--color-border)] pt-2 font-bold`}>
            <span>Total</span>
            <span>{formatNaira(cost.total)}</span>
          </div>
          <p className="text-xs leading-4 font-semibold text-[color:var(--color-control-trust)]">You pay after you choose your team.</p>
        </div>
      ) : (
        <p className={`mt-2 text-xs leading-4 ${grayText}`}>Add your team size and pay in step 2 to see the cost.</p>
      )}
    </div>
  );
}