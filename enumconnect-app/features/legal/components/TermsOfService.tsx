"use client";

import { useEffect, useState } from "react";
import { termsDocuments } from "../data/terms";

type Audience = keyof typeof termsDocuments;

const audiences: { id: Audience; label: string }[] = [
  { id: "researcher", label: "Researcher" },
  { id: "enumerator", label: "Enumerator" },
];

export function TermsOfService({
  initialAudience = "researcher",
}: {
  initialAudience?: Audience;
}) {
  const [audience, setAudience] = useState<Audience>(initialAudience);
  const termsDocument = termsDocuments[audience];
  const [activeSection, setActiveSection] = useState(
    termsDocument.sections[0]?.id ?? "",
  );

  useEffect(() => {
    const headings = termsDocument.sections
      .map(({ id }) => globalThis.document.getElementById(`${id}-heading`))
      .filter((heading): heading is HTMLElement => heading !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleHeading = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (first, second) =>
              first.boundingClientRect.top - second.boundingClientRect.top,
          )[0];

        if (visibleHeading) {
          setActiveSection(visibleHeading.target.id.replace(/-heading$/, ""));
        }
      },
      { rootMargin: "-96px 0px -70% 0px", threshold: 0 },
    );

    headings.forEach((heading) => observer.observe(heading));
    return () => observer.disconnect();
  }, [termsDocument]);

  return (
    <>
      <section className="bg-[#f1f0ff]">
        <div className="mx-auto w-[min(calc(100%-80px),1312px)] py-7 max-[640px]:w-[min(calc(100%-44px),480px)] max-[640px]:pt-7 max-[640px]:pb-4">
          <h1 className="m-0 text-[28px] leading-tight font-extrabold text-[#212121] max-[640px]:text-[30px]">
            Terms of Service
          </h1>
          <div
            className="mt-4 flex w-fit rounded-full bg-[#dcdcf7] p-1"
            role="tablist"
            aria-label="Terms of service audience"
          >
            {audiences.map(({ id, label }) => (
              <button
                key={id}
                id={`${id}-terms-tab`}
                type="button"
                role="tab"
                aria-selected={audience === id}
                aria-controls="terms-panel"
                onClick={() => {
                  setAudience(id);
                  setActiveSection(termsDocuments[id].sections[0]?.id ?? "");
                }}
                className={`min-w-[136px] rounded-full px-7 py-2 text-sm font-semibold transition-colors max-[480px]:min-w-0 max-[480px]:px-6 ${
                  audience === id
                    ? "bg-white text-[#000080] shadow-sm"
                    : "text-[#424242] hover:text-[#000080]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-[min(calc(100%-80px),1312px)] grid-cols-[250px_minmax(0,1fr)] gap-11 py-10 max-[800px]:grid-cols-1 max-[800px]:gap-7 max-[640px]:w-[min(calc(100%-44px),480px)] max-[640px]:py-7">
        <aside className="sticky top-24 max-h-[calc(100vh-7rem)] self-start overflow-y-auto max-[800px]:hidden">
          <h2 className="mb-3 text-xs font-extrabold uppercase tracking-[0.12em] text-[#424242]">
            On this page
          </h2>
          <nav
            aria-label="Terms of service sections"
            className="flex flex-col gap-1 max-[800px]:max-h-52 max-[800px]:overflow-y-auto"
          >
            {termsDocument.sections.map((section, index) => {
              const isActive = activeSection === section.id;

              return (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => setActiveSection(section.id)}
                  className={`rounded-r border-l-4 px-3 py-2 text-sm no-underline transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#000080] ${
                    isActive
                      ? "border-[#000080] bg-[#f1f0ff] font-bold text-[#000080]"
                      : "border-transparent font-medium text-[#575757] hover:bg-[#f1f0ff] hover:text-[#000080]"
                  }`}
                >
                  {index + 1}. {section.title}
                </a>
              );
            })}
          </nav>
        </aside>

        <article
          id="terms-panel"
          role="tabpanel"
          aria-labelledby={`${audience}-terms-tab`}
          className="min-w-0 text-justify text-sm leading-[1.7] text-[#424242] max-[640px]:text-base max-[640px]:leading-[1.65]"
        >
          <h2 className="mb-2 text-left text-xl leading-snug font-extrabold text-[#212121]">
            {termsDocument.title}
          </h2>
          <div className="mb-4 flex flex-wrap gap-x-8 gap-y-1 text-left text-xs text-[#575757] max-[640px]:text-sm">
            <p className="m-0">
              Effective Date:{" "}
              <time dateTime={termsDocument.effectiveDate.dateTime}>
                {termsDocument.effectiveDate.label}
              </time>
            </p>
            <p className="m-0">
              Last Updated:{" "}
              <time dateTime={termsDocument.lastUpdated.dateTime}>
                {termsDocument.lastUpdated.label}
              </time>
            </p>
          </div>

          <div className="space-y-5 max-[640px]:space-y-6">
            {termsDocument.introduction.map((paragraph) => (
              <p key={paragraph} className="m-0">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-7 space-y-7">
            {termsDocument.sections.map((section, index) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-28"
                aria-labelledby={`${section.id}-heading`}
              >
                <h3
                  id={`${section.id}-heading`}
                  className="mb-2 text-left text-base leading-snug font-extrabold text-[#212121] max-[640px]:text-lg"
                >
                  {index + 1}. {section.title}
                </h3>
                {section.paragraphs && (
                  <div className="space-y-5 max-[640px]:space-y-6">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph} className="m-0">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                )}
                {section.contactDetails && (
                  <div className="mt-3 space-y-3">
                    {section.contactDetails.map(({ label, value, href }) => (
                      <p key={label} className="m-0">
                        <strong>{label}:</strong>{" "}
                        {href ? (
                          <a
                            href={href}
                            className="text-[#000080] underline"
                          >
                            {value}
                          </a>
                        ) : (
                          value
                        )}
                      </p>
                    ))}
                  </div>
                )}
                {section.bullets && (
                  <ul className="mt-2 list-disc space-y-4 pl-5 marker:text-[#000080]">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
                {section.closingParagraphs && (
                  <div className="mt-4 space-y-5 max-[640px]:space-y-6">
                    {section.closingParagraphs.map((paragraph) => (
                      <p key={paragraph} className="m-0">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                )}
              </section>
            ))}
          </div>
          {termsDocument.acknowledgement && (
            <p className="mt-7 font-semibold text-[#212121]">
              {termsDocument.acknowledgement}
            </p>
          )}
        </article>
      </section>
    </>
  );
}
