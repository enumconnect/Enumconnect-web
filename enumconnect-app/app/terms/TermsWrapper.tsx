"use client";

import { useSearchParams } from "next/navigation";
import { TermsOfService } from "@/features/legal/components/TermsOfService";

export default function TermsWrapper() {
  const searchParams = useSearchParams();
  const audience = searchParams.get("audience");

  return (
    <TermsOfService
      initialAudience={audience === "enumerator" ? "enumerator" : "researcher"}
    />
  );
}