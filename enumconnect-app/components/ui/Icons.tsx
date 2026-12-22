/**
 * Placeholder icon components.
 * Each is a plain SVG using the same 20×20 viewBox and stroke convention as
 * the Icon helper in features/projects/components/WizardParts.tsx.
 *
 * TODO: swap the <path> contents for your Figma-exported SVG paths when ready.
 */

type IconProps = { size?: number; className?: string };

/** ↓ Download / export — placeholder: arrow pointing down into a tray */
export function DownloadIcon({ size = 20, className = "" }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* TODO: replace with Figma-exported download icon path */}
      <path d="M10 3v10M6 9l4 4 4-4" />
      <path d="M3 15h14v2H3z" />
    </svg>
  );
}

/** 📅 Calendar — placeholder: simple calendar outline */
export function CalendarIcon({ size = 20, className = "" }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* TODO: replace with Figma-exported calendar icon path */}
      <rect x="2" y="4" width="16" height="14" rx="2" />
      <path d="M6 2v4M14 2v4M2 9h16" />
    </svg>
  );
}

/** ✓ Check mark — placeholder: simple tick */
export function CheckIcon({ size = 16, className = "" }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* TODO: replace with Figma-exported check icon path */}
      <path d="M4 10l4.5 4.5L16 6" />
    </svg>
  );
}

/** ← Arrow left — placeholder: back-navigation chevron */
export function ArrowLeftIcon({ size = 16, className = "" }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* TODO: replace with Figma-exported back-arrow icon path */}
      <path d="M16 10H4M8 5l-4 5 4 5" />
    </svg>
  );
}

/** ⚠ Flag — placeholder: flag outline for flagged responses */
export function FlagIcon({ size = 16, className = "" }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* TODO: replace with Figma-exported flag icon path */}
      <path d="M4 3v14M4 3h10l-3 4.5L14 12H4" />
    </svg>
  );
}

/** ✕ Close / X — for modal and drawer dismiss buttons */
export function XIcon({ size = 20, className = "" }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* TODO: replace with Figma-exported X icon path */}
      <path d="M5 5l10 10M15 5L5 15" />
    </svg>
  );
}

/** 💬 Message — for "Send a message" button */
export function MessageIcon({ size = 20, className = "" }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* TODO: replace with Figma-exported message icon path */}
      <path d="M2 4h16v10H2zM2 14l4-3M18 14l-4-3" />
    </svg>
  );
}

/** ⬛ QR code — placeholder square for the field-pass QR area */
export function QrCodeIcon({ size = 20, className = "" }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* TODO: replace with Figma-exported QR icon path */}
      <rect x="2" y="2" width="7" height="7" rx="1" />
      <rect x="11" y="2" width="7" height="7" rx="1" />
      <rect x="2" y="11" width="7" height="7" rx="1" />
      <path d="M11 11h3v3M14 14h4v4M14 11h3" />
    </svg>
  );
}

/** 🖨 Printer — for the Print field pass button */
export function PrinterIcon({ size = 20, className = "" }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* TODO: replace with Figma-exported printer icon path */}
      <path d="M5 7V3h10v4" />
      <rect x="2" y="7" width="16" height="8" rx="1" />
      <path d="M5 11h10M5 15h10v2H5z" />
    </svg>
  );
}

/** ★ Star — for enumerator rating */
export function StarIcon({ size = 16, className = "" }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="currentColor"
      stroke="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* TODO: replace with Figma-exported star icon path */}
      <path d="M10 2l2.4 4.9 5.4.8-3.9 3.8.9 5.3L10 14.4l-4.8 2.4.9-5.3L2.2 7.7l5.4-.8z" />
    </svg>
  );
}

/** ✓ Shield / verified badge — for verified enumerator label */
export function VerifiedIcon({ size = 16, className = "" }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* TODO: replace with Figma-exported verified/shield icon path */}
      <path d="M10 2l7 3v5c0 4-3 7-7 8C3 17 0 14 0 10V5z" />
      <path d="M7 10l2.5 2.5L14 7" />
    </svg>
  );
}

/** ➕ Plus / Add — for "Add to team" button */
export function PlusIcon({ size = 16, className = "" }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* TODO: replace with Figma-exported plus icon path */}
      <path d="M10 4v12M4 10h12" />
    </svg>
  );
}

/** ∨ Chevron down — for dropdowns and "Change project" select */
export function ChevronDownIcon({ size = 16, className = "" }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* TODO: replace with Figma-exported chevron-down icon path */}
      <path d="M5 8l5 5 5-5" />
    </svg>
  );
}

/** ↗ External link — for "See the conversation" and similar outbound links */
export function ExternalLinkIcon({ size = 14, className = "" }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* TODO: replace with Figma-exported external-link icon path */}
      <path d="M11 3h6v6M17 3l-9 9M8 5H4a1 1 0 00-1 1v10a1 1 0 001 1h10a1 1 0 001-1v-4" />
    </svg>
  );
}

/** ● Filled circle check — for completed stepper stages (Screen 8) */
export function CircleCheckIcon({ size = 24, className = "" }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* TODO: replace with Figma-exported circle-check icon path */}
      <circle cx="12" cy="12" r="12" />
      <path
        d="M7 12l3.5 3.5L17 8"
        fill="none"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** ◎ Open/external — for the "Open" link in the response table */
export function OpenIcon({ size = 14, className = "" }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* TODO: replace with Figma-exported open/expand icon path */}
      <path d="M13 3h4v4M17 3l-7 7M8 5H4a1 1 0 00-1 1v10a1 1 0 001 1h10a1 1 0 001-1v-4" />
    </svg>
  );
}

/** ✉ Envelope — for Messages empty state */
export function EnvelopeIcon({ size = 24, className = "" }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* TODO: replace with Figma-exported envelope icon path */}
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M2 7l10 7 10-7" />
    </svg>
  );
}

/** 🔍 Search — for search inputs */
export function SearchIcon({ size = 16, className = "" }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* TODO: replace with Figma-exported search icon path */}
      <circle cx="8.5" cy="8.5" r="5.5" />
      <path d="M13 13l4 4" />
    </svg>
  );
}

/** → Arrow right / invite sent — for notification "Invites sent" */
export function ArrowRightIcon({ size = 16, className = "" }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* TODO: replace with Figma-exported arrow-right icon path */}
      <path d="M4 10h12M12 5l5 5-5 5" />
    </svg>
  );
}

/** ✕ Circle X — for notification "Invite declined" */
export function CircleXIcon({ size = 16, className = "" }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* TODO: replace with Figma-exported circle-x icon path */}
      <circle cx="10" cy="10" r="8" />
      <path d="M7 7l6 6M13 7l-6 6" />
    </svg>
  );
}

/** ☰ Hamburger / list — for notification "Project posted" fallback */
export function BulletListIcon({ size = 16, className = "" }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* TODO: replace with Figma-exported bullet-list icon path */}
      <path d="M4 5h12M4 10h12M4 15h12" />
    </svg>
  );
}
