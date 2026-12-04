import type { Metadata } from "next";
import { Suspense } from "react";
import { Footer } from "@/features/landing/components/Footer";
import { Navbar } from "@/features/landing/components/Navbar";
import { TermsWrapper } from "./TermsWrapper";

export const metadata: Metadata = {
  title: "Terms of Service | EnumConnect",
  description:
    "Read the EnumConnect Terms of Service for researchers and enumerators.",
};

export default function TermsPage() {
  return (
    <div className="bg-[var(--color-bg-page)]">
      <Navbar />
      <main className="pt-[72px] max-[850px]:pt-16">
        <Suspense fallback={null}>
          <TermsWrapper />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}