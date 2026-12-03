import type { Metadata } from "next";
import { Footer } from "@/features/landing/components/Footer";
import { Navbar } from "@/features/landing/components/Navbar";
import { TermsOfService } from "@/features/legal/components/TermsOfService";
export const dynamic = 'force-dynamic';
export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Terms of Service | EnumConnect",
    description:
      "Read the EnumConnect Terms of Service for researchers and enumerators.",
  };
}

export default async function TermsPage({
  searchParams,
}: PageProps<"/terms">) {
  const { audience } = await searchParams;

  return (
    <div className="bg-[var(--color-bg-page)]">
      <Navbar />
      <main className="pt-[72px] max-[850px]:pt-16">
        <TermsOfService
          initialAudience={audience === "enumerator" ? "enumerator" : "researcher"}
        />
      </main>
      <Footer />
    </div>
  );
}
