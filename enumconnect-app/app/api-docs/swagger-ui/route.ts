import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Serve the official prebuilt bundle without rebundling its internal modules.
// Its file is explicitly included in Next.js output tracing for deployments.
export async function GET() {
  const javascript = await readFile(
    join(process.cwd(), "node_modules/swagger-ui-dist/swagger-ui-bundle.js"),
    "utf8",
  );
  return new Response(javascript, {
    headers: {
      "Content-Type": "application/javascript; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
