import type { Metadata } from "next";
import { Footer } from "@/features/landing/components/Footer";
import { Navbar } from "@/features/landing/components/Navbar";
import { PrivacyPolicy } from "@/features/legal/components/PrivacyPolicy";

export const metadata: Metadata = {
  title: "Privacy Policy | EnumConnect",
  description:
    "Learn how EnumConnect collects, uses, and protects personal information.",
};

export default function PrivacyPage() {
  return (
    <div className="bg-[var(--color-bg-page)]">
      <Navbar />
      <main className="pt-[72px] max-[850px]:pt-16">
        <PrivacyPolicy />
      </main>
      <Footer />
    </div>
  );
}
