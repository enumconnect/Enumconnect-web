"use client";

import { useState } from "react";
import {
  ArrowRightIcon,
  BulletListIcon,
  CheckIcon,
  CircleXIcon,
  PlusIcon,
  XIcon,
} from "@/components/ui/Icons";
import type { NotificationItem, NotificationKind } from "@/features/messages/types";

// ─── Static notification data ──────────────────────────────────────────────────
// TODO: connect API — replace with real notifications fetch

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "n1",
    kind: "new_application",
    title: "New application",
    description: "Amina Kabir applied to Clinic exit interviews.",
    time: "10 min ago",
    read: false,
  },
  {
    id: "n2",
    kind: "invite_accepted",
    title: "Invite accepted",
    description: "Ibrahim Musa applied to Clinic exit interviews after your invite.",
    time: "1 h ago",
    read: false,
  },
  {
    id: "n3",
    kind: "invite_declined",
    title: "Invite declined",
    description: "Aisha Yusuf declined your invitation to Clinic exit interviews. Not free 2 to 9 Dec.",
    time: "3 h ago",
    read: true,
  },
  {
    id: "n4",
    kind: "new_application",
    title: "New application",
    description: "Fatima Bello applied to Clinic exit interviews.",
    time: "Yesterday",
    read: true,
  },
  {
    id: "n5",
    kind: "invites_sent",
    title: "Invites sent",
    description: "You invited 4 enumerators to apply to Clinic exit interviews.",
    time: "Mon 17 Nov",
    read: true,
  },
  {
    id: "n6",
    kind: "project_posted",
    title: "Project posted",
    description:
      "Clinic exit interviews is live. Verified enumerators near Zaria can apply until 25 Nov.",
    time: "Sun 16 Nov",
    read: true,
  },
];

// ─── Icon per notification kind ───────────────────────────────────────────────

function NotifIcon({ kind }: { kind: NotificationKind }) {
  const base = "grid size-8 shrink-0 place-items-center rounded-full";
  if (kind === "new_application") {
    return (
      <span className={`${base} bg-[#e3f2ff] text-[#1d5fbf]`}>
        <PlusIcon size={15} />
      </span>
    );
  }
  if (kind === "invite_accepted") {
    return (
      <span className={`${base} bg-[color:var(--color-banner-bg)] text-[color:var(--color-banner-text)]`}>
        <CheckIcon size={14} />
      </span>
    );
  }
  if (kind === "invite_declined") {
    return (
      <span className={`${base} bg-[#fdecec] text-[#c62828]`}>
        <CircleXIcon size={15} />
      </span>
    );
  }
  if (kind === "invites_sent") {
    return (
      <span className={`${base} bg-[#f1f1ff] text-[color:var(--color-primary)]`}>
        <ArrowRightIcon size={15} />
      </span>
    );
  }
  // project_posted
  return (
    <span className={`${base} bg-[color:var(--color-banner-bg)] text-[color:var(--color-banner-text)]`}>
      <BulletListIcon size={14} />
    </span>
  );
}

// ─── Main panel ────────────────────────────────────────────────────────────────

type Props = {
  onClose: () => void;
};

export function NotificationsPanel({ onClose }: Props) {
  const [items, setItems] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [emailMe, setEmailMe] = useState(true);
  const hasUnread = items.some((n) => !n.read);

  function markAllRead() {
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));
  }

  return (
    <>
      {/* Backdrop */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-40 bg-[#c0bdd4]/60"
        onClick={onClose}
      />

      {/* Panel */}
      <div
        role="dialog"
        aria-label="Notifications"
        className="absolute right-0 top-[calc(100%+8px)] z-50 w-[min(calc(100vw-16px),380px)] overflow-hidden rounded-[16px] border border-[color:var(--color-border)] bg-white shadow-[0_12px_40px_rgba(0,0,0,0.14)]"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-4 py-3.5">
          <span className="text-[16px] font-extrabold text-[color:var(--color-text-primary)]">
            Notifications
          </span>
          {hasUnread && (
            <button
              type="button"
              onClick={markAllRead}
              className="text-[13px] font-bold text-[color:var(--color-primary)] hover:underline"
            >
              Mark all as read
            </button>
          )}
        </div>

        {/* Notification list */}
        <ul className="max-h-[420px] overflow-y-auto divide-y divide-[color:var(--color-border)]">
          {items.map((item) => (
            <li
              key={item.id}
              className={`flex items-start gap-3 px-4 py-3 ${
                !item.read ? "bg-[#f8f8ff]" : ""
              }`}
            >
              <NotifIcon kind={item.kind} />
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-[13px] font-bold text-[color:var(--color-text-primary)]">
                    {item.title}
                  </p>
                  <span className="shrink-0 text-[11px] text-[color:var(--color-text-secondary)]">
                    {item.time}
                  </span>
                </div>
                <p className="mt-0.5 text-[12px] leading-5 text-[color:var(--color-text-body)]">
                  {item.description}
                </p>
              </div>
              {/* Unread dot */}
              {!item.read && (
                <span
                  aria-label="Unread"
                  className="mt-1.5 size-2 shrink-0 rounded-full bg-[color:var(--color-primary)]"
                />
              )}
            </li>
          ))}
        </ul>

        {/* Footer */}
        <div className="flex items-center justify-between gap-3 border-t border-[color:var(--color-border)] px-4 py-3">
          {/* "See all applicants" — not designed as a destination, non-navigating */}
          <button
            type="button"
            className="text-[13px] font-bold text-[color:var(--color-primary)] hover:underline"
          >
            See all applicants
          </button>

          {/* Email me too toggle */}
          <label className="flex cursor-pointer items-center gap-2 text-[13px] text-[color:var(--color-text-body)]">
            Email me too
            <button
              type="button"
              role="switch"
              aria-checked={emailMe}
              onClick={() => setEmailMe((v) => !v)}
              className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
                emailMe ? "bg-[color:var(--color-primary)]" : "bg-[#c8c8c8]"
              }`}
            >
              <span
                className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
                  emailMe ? "translate-x-5" : "translate-x-0.5"
                }`}
              />
            </button>
          </label>
        </div>
      </div>
    </>
  );
}
