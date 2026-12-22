"use client";

import { useEffect } from "react";

export function Toast({ message, onDone }: { message: string; onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 3500);
    return () => clearTimeout(t);
  }, [message, onDone]);

  return (
    <div
      role="status"
      className="fixed bottom-6 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-2 rounded-lg bg-[#00002e] px-4 py-3 text-xs leading-4 font-semibold text-white shadow-lg"
    >
      <span className="grid size-4 place-items-center rounded-full bg-[color:var(--color-control-trust)] text-[10px]">✓</span>
      {message}
    </div>
  );
}