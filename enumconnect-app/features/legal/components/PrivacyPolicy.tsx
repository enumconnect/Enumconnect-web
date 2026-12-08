"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import {
  privacyPolicy,
  type PrivacyPolicyBullet,
} from "../data/privacyPolicy";

function BulletList({
  bullets,
  ordered = false,
}: {
  bullets: PrivacyPolicyBullet[];
  ordered?: boolean;
}) {
  const items = bullets.map((bullet, index) => (
    <li key={typeof bullet === "string" ? bullet : `${bullet.label}-${index}`}>
      {typeof bullet === "string" ? (
        bullet
      ) : (
        <>
          <strong>{bullet.label}</strong> {bullet.text}
        </>
      )}
    </li>
  ));
  const className =
    "mt-2 space-y-3 pl-5 marker:text-[#000080] max-[640px]:space-y-4";

  return ordered ? (
    <ol className={`list-decimal ${className}`}>{items}</ol>
  ) : (
    <ul className={`list-disc ${className}`}>{items}</ul>
  );
}

export function PrivacyPolicy() {
  const [activeSection, setActiveSection] = useState(
    privacyPolicy.sections[0]?.id ?? "",
  );
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [backToTopBottom, setBackToTopBottom] = useState(32);

  useEffect(() => {
    const headings = privacyPolicy.sections
      .map(({ id }) => document.getElementById(`${id}-heading`))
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
  }, []);

  useEffect(() => {
    const updateButtonPosition = () => {
      const baseBottom = window.innerWidth <= 640 ? 20 : 32;
      const footer = document.querySelector("footer");
      const footerTop = footer?.getBoundingClientRect().top;
      const buttonHeight = 48;
      const shouldMoveAboveFooter =
        footerTop !== undefined &&
        footerTop < window.innerHeight - baseBottom - buttonHeight;

      setShowBackToTop(window.scrollY > window.innerHeight);
      setBackToTopBottom(
        shouldMoveAboveFooter
          ? Math.ceil(window.innerHeight - footerTop + 16)
          : baseBottom,
      );
    };

    updateButtonPosition();
    window.addEventListener("scroll", updateButtonPosition, { passive: true });
    window.addEventListener("resize", updateButtonPosition);
    return () => {
      window.removeEventListener("scroll", updateButtonPosition);
      window.removeEventListener("resize", updateButtonPosition);
    };
  }, []);

  return (
    <>
      <section className="bg-[#f1f0ff]">
        <div className="mx-auto w-[min(calc(100%-80px),1312px)] py-7 max-[640px]:w-[min(calc(100%-44px),480px)] max-[640px]:py-6">
          <h1 className="m-0 text-[28px] leading-tight font-extrabold text-[#212121] max-[640px]:text-[26px]">
            EnumConnect Privacy Policy
          </h1>
        </div>
      </section>

      <section className="mx-auto grid w-[min(calc(100%-80px),1312px)] grid-cols-[250px_minmax(0,1fr)] gap-11 py-10 max-[800px]:grid-cols-1 max-[800px]:gap-7 max-[640px]:w-[min(calc(100%-44px),480px)] max-[640px]:py-7">
        <aside className="sticky top-24 self-start max-[800px]:hidden">
          <h2 className="mb-3 text-xs font-extrabold uppercase tracking-[0.12em] text-[#424242]">
            On this page
          </h2>
          <nav aria-label="Privacy policy sections" className="flex flex-col gap-1">
            {privacyPolicy.sections.map((section, index) => {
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

        <article className="min-w-0 text-justify text-sm leading-[1.7] text-[#424242] max-[640px]:text-base max-[640px]:leading-[1.65]">
          <h2 className="mb-2 text-left text-xl leading-snug font-extrabold text-[#212121]">
            Privacy Policy
          </h2>
          <div className="mb-4 flex flex-wrap gap-x-8 gap-y-1 text-left text-xs text-[#575757] max-[640px]:text-sm">
            <p className="m-0">
              Effective Date: {privacyPolicy.effectiveDate}
            </p>
            <p className="m-0">
              Last Updated: {privacyPolicy.lastUpdated}
            </p>
          </div>

          <div className="mt-7 space-y-7">
            {privacyPolicy.sections.map((section, index) => (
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
                  <div className="space-y-3 max-[640px]:space-y-4">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph} className="m-0">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                )}
                {section.bullets && (
                  <BulletList
                    bullets={section.bullets}
                    ordered={section.ordered}
                  />
                )}
                {section.subsections?.map((subsection) => (
                  <div key={subsection.title} className="mt-5">
                    <h4 className="mb-2 text-left text-sm font-bold text-[#212121] max-[640px]:text-base">
                      {subsection.title}
                    </h4>
                    {subsection.paragraphs && (
                      <div className="space-y-3 max-[640px]:space-y-4">
                        {subsection.paragraphs.map((paragraph) => (
                          <p key={paragraph} className="m-0">
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    )}
                    {subsection.bullets && (
                      <BulletList bullets={subsection.bullets} />
                    )}
                    {subsection.paragraphsAfter && (
                      <div className="mt-4 space-y-3 max-[640px]:space-y-4">
                        {subsection.paragraphsAfter.map((paragraph) => (
                          <p key={paragraph} className="m-0">
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                {section.closingParagraphs && (
                  <div className="mt-4 space-y-3 max-[640px]:space-y-4">
                    {section.closingParagraphs.map((paragraph) => (
                      <p key={paragraph} className="m-0">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                )}
                {section.contactDetails && (
                  <div className="mt-4 space-y-3 rounded-lg bg-[#f1f0ff] p-5 text-left">
                    {section.contactDetails.map(({ label, value, href }) => (
                      <p key={label} className="m-0">
                        <strong>{label}:</strong>{" "}
                        {href ? (
                          <a
                            href={href}
                            className="text-[#000080] no-underline"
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
              </section>
            ))}
          </div>
        </article>
      </section>

      {showBackToTop && (
        <button
          type="button"
          aria-label="Back to top"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
                .matches
                ? "instant"
                : "smooth",
            })
          }
          className="fixed right-8 z-40 grid size-12 place-items-center rounded-full bg-[#000080] text-white shadow-lg transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#000080] max-[640px]:right-5"
          style={{ bottom: backToTopBottom }}
        >
          <ArrowUp size={22} aria-hidden="true" />
        </button>
      )}
    </>
  );
}
