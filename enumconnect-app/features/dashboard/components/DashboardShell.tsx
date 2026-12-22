"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  Bell,
  ChevronDown,
  CircleHelp,
  LogOut,
  Menu,
  Settings,
  UserRound,
  X,
} from "lucide-react";
import { getFirstName, getInitials } from "@/features/dashboard/lib/name";
import { NotificationsPanel } from "@/features/messages/components/NotificationsPanel";

const nav = [
  { label: "Dashboard", href: "/researcher/dashboard" },
  { label: "Projects", href: "/researcher/projects" },
  { label: "Messages", href: "/researcher/messages" },
  { label: "Payments", href: "/researcher/payments" },
];

type Props = {
  fullName: string;
  email: string;
  hasNotifications?: boolean;
  children: React.ReactNode;
};

export function DashboardShell({
  fullName,
  email,
  hasNotifications = false,
  children,
}: Props) {
  const pathname = usePathname();
  const router = useRouter();
  const menuRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [localHasNotif, setLocalHasNotif] = useState(hasNotifications);
  const bellRef = useRef<HTMLDivElement>(null);
  const firstName = getFirstName(fullName); // "Chiamaka"
  const initials = getInitials(fullName); // "CO"

  useEffect(() => {
    if (!menuOpen) return;

    function closeOnOutsideClick(event: MouseEvent) {
      if (!menuRef.current?.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    document.addEventListener("mousedown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  const isActive = (href: string) =>
    pathname === href ||
    pathname.startsWith(`${href}/`) ||
    (href === "/researcher/dashboard" &&
      pathname.startsWith("/researcher/profile"));

  async function logout() {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.replace("/login");
      router.refresh();
    } finally {
      setLoggingOut(false);
      setMenuOpen(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#F8FFFD]">
      <header className="sticky top-0 z-30 border-b border-[#E4E8F0] bg-white">
        <div className="mx-auto flex h-[60px] w-[min(calc(100%-32px),1200px)] items-center justify-between gap-3 sm:gap-6 md:h-[72px]">
          <Link
            href="/"
            aria-label="EnumConnect home"
            className="shrink-0"
          >
            <Image
              src="/icons/EnumLogo.svg"
              alt="EnumConnect"
              width={120}
              height={32}
              priority
              className="h-auto w-[120px] max-[380px]:w-[100px]"
            />
          </Link>

          <nav
            aria-label="Main"
            className="hidden h-full flex-1 gap-9 pl-8 md:flex"
          >
            {nav.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                aria-current={isActive(href) ? "page" : undefined}
                className={`relative flex h-full items-center text-[16px] transition-colors ${
                  isActive(href)
                    ? "font-bold text-[#000080] after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:rounded-full after:bg-[#000080]"
                    : "font-normal text-[#575757] hover:text-[#000080]"
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3 sm:gap-4">
            <div ref={bellRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotifOpen((v) => !v);
                  setLocalHasNotif(false);
                }}
                aria-label={
                  localHasNotif
                    ? "Notifications, you have new ones"
                    : "Notifications"
                }
                className="relative text-[#424242] hover:text-[#000080]"
              >
                <Bell size={22} strokeWidth={1.8} />
                {localHasNotif && (
                  <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[#E5484D]" />
                )}
              </button>
              {notifOpen && (
                <NotificationsPanel onClose={() => setNotifOpen(false)} />
              )}
            </div>

            <div ref={menuRef} className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((open) => !open)}
                aria-expanded={menuOpen}
                aria-haspopup="menu"
                className="flex items-center gap-2.5"
                aria-label={`Account menu for ${fullName}`}
              >
                <span className="grid h-9 w-9 place-items-center rounded-full bg-[#2F9D63] text-[14px] font-bold text-white">
                  {initials}
                </span>
                <span className="hidden text-[15px] font-bold text-[#1a1a1a] sm:inline">
                  {firstName}
                </span>
                <ChevronDown
                  size={16}
                  className={`text-[#424242] transition-transform ${menuOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>

              {menuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 top-[calc(100%+12px)] w-[220px] overflow-hidden rounded-[12px] border border-[#D3D5DB] bg-white py-1.5 shadow-[0_12px_28px_rgba(26,26,26,0.12)]"
                >
                  <div className="border-b border-[#E4E8F0] px-4 py-3">
                    <p className="m-0 text-[14px] font-bold text-[#1a1a1a]">
                      {fullName}
                    </p>
                    <p className="mt-1 truncate text-[12px] text-[#777]">
                      {email || "Email not available"}
                    </p>
                  </div>
                  <Link
                    role="menuitem"
                    href="/researcher/profile"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 text-[14px] text-[#424242] hover:bg-[#F5F6FA]"
                  >
                    <UserRound size={18} /> My profile
                  </Link>
                  <Link
                    role="menuitem"
                    href="/researcher/settings"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 text-[14px] text-[#424242] hover:bg-[#F5F6FA]"
                  >
                    <Settings size={18} /> Settings
                  </Link>
                  <a
                    role="menuitem"
                    href="mailto:enumhubafrica@gmail.com"
                    className="flex items-center gap-3 px-4 py-3 text-[14px] text-[#424242] hover:bg-[#F5F6FA]"
                  >
                    <CircleHelp size={18} /> Help
                  </a>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={logout}
                    disabled={loggingOut}
                    className="mt-1 flex w-full items-center gap-3 border-t border-[#E4E8F0] px-4 py-3 text-[14px] font-semibold text-[#C42B2B] hover:bg-[#FFF5F5] disabled:opacity-60"
                  >
                    <LogOut size={18} />
                    {loggingOut ? "Logging out…" : "Log out"}
                  </button>
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={() => setMobileNavOpen((open) => !open)}
              aria-label={mobileNavOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={mobileNavOpen}
              aria-controls="mobile-main-navigation"
              className="grid h-9 w-9 place-items-center rounded-lg text-[#424242] hover:bg-[#F5F6FA] hover:text-[#000080] md:hidden"
            >
              {mobileNavOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>

        {mobileNavOpen && (
          <nav
            id="mobile-main-navigation"
            aria-label="Main"
            className="grid gap-1 border-t border-[#E4E8F0] bg-white px-4 py-2 md:hidden"
          >
            {nav.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                aria-current={isActive(href) ? "page" : undefined}
                onClick={() => setMobileNavOpen(false)}
                className={`flex min-h-11 items-center rounded-lg px-3 text-[14px] ${
                  isActive(href)
                    ? "bg-[#F1F1FF] font-bold text-[#000080]"
                    : "text-[#575757] hover:bg-[#F5F6FA]"
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>
        )}
      </header>

      <main className="mx-auto w-[min(calc(100%-32px),1200px)] py-10 md:py-14">
        {children}
      </main>
    </div>
  );
}
