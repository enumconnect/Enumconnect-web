import type { Metadata } from "next";
import Link from "next/link";
import { ApiDocumentation } from "./swagger";

export const metadata: Metadata = {
  title: "API Documentation | EnumConnect",
  description: "Interactive documentation for the implemented EnumConnect API endpoints.",
  robots: { index: false, follow: false },
};

export default function ApiDocsPage() {
  return (
    <main className="min-h-screen bg-white text-[#212121]">
      <header className="border-b border-[#d4d4d4] bg-[#f1f0ff] px-6 py-6">
        <div className="mx-auto max-w-7xl">
          <Link href="/" className="text-sm font-bold text-[#000080]">← EnumConnect home</Link>
          <h1 className="mt-3 text-3xl font-extrabold">API documentation</h1>
          <p className="mt-2 max-w-3xl text-sm leading-6">
            Explore endpoints and use Try it out to send requests to this app.
            Sign in through the login endpoint first; your browser carries the session cookies for protected requests.
            Requests run against real data, so use a test account.
          </p>
          <a href="/api/openapi" className="mt-3 inline-block text-sm font-bold text-[#000080] underline">OpenAPI JSON / Postman import</a>
        </div>
      </header>
      <ApiDocumentation />
    </main>
  );
}
