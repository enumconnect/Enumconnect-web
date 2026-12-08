/**
 * Preview layout — no auth, no Supabase.
 * Wraps preview pages in a static shell that looks like the dashboard
 * so designs render correctly without any backend.
 */

import Image from "next/image";

export default function PreviewLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#F8FFFD]">
      {/* Static navbar — same visual as DashboardShell but zero API calls */}
      <header className="sticky top-0 z-30 border-b border-[#E4E8F0] bg-white">
        <div className="mx-auto flex h-[60px] w-[min(calc(100%-32px),1200px)] items-center justify-between gap-3 md:h-[72px]">
          {/* Logo */}
          <span className="shrink-0">
            <Image
              src="/icons/EnumLogo.svg"
              alt="EnumConnect"
              width={120}
              height={32}
              className="h-auto w-[120px]"
            />
          </span>

          {/* Nav links */}
          <nav className="hidden gap-9 md:flex">
            {["Dashboard", "Projects", "Messages", "Payments"].map((label) => (
              <span
                key={label}
                className={`text-[16px] ${
                  label === "Projects"
                    ? "font-bold text-[#000080]"
                    : "font-normal text-[#575757]"
                }`}
              >
                {label}
              </span>
            ))}
          </nav>

          {/* Avatar */}
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#2F9D63] text-[14px] font-bold text-white">
              CO
            </span>
            <span className="hidden text-[15px] font-bold text-[#1a1a1a] sm:inline">
              Chiamaka
            </span>
          </div>
        </div>
      </header>

      {/* Page content */}
      <main className="mx-auto w-[min(calc(100%-32px),1200px)] py-10 md:py-14">
        {children}
      </main>
    </div>
  );
}
