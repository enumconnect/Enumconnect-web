"use client";

import Script from "next/script";
import { useRef, useState } from "react";
import "swagger-ui-dist/swagger-ui.css";

declare global {
  interface Window {
    SwaggerUIBundle?: {
      (options: Record<string, unknown>): unknown;
      presets: { apis: unknown };
    };
  }
}

export function ApiDocumentation() {
  const container = useRef<HTMLDivElement>(null);
  const [error, setError] = useState(false);

  return (
    <>
      {error && <p role="alert" className="p-8 text-center">Could not load Swagger UI. Refresh the page or use the OpenAPI JSON link above.</p>}
      <div ref={container} aria-label="Interactive API reference" />
      <Script
        id="swagger-ui-bundle"
        src="/api-docs/swagger-ui?v=5.36.0"
        strategy="afterInteractive"
        onError={() => setError(true)}
        onReady={() => {
          const SwaggerUI = window.SwaggerUIBundle;
          if (!SwaggerUI || !container.current) return;
          // Swagger owns this empty container; React owns the surrounding page.
          container.current.replaceChildren();
          SwaggerUI({
            domNode: container.current,
            url: "/api/openapi",
            presets: [SwaggerUI.presets.apis],
            docExpansion: "list",
            filter: true,
            displayRequestDuration: true,
            withCredentials: true,
            persistAuthorization: false,
            validatorUrl: null,
          });
        }}
      />
    </>
  );
}
