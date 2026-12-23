import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const baseUrl = process.env.API_DOCS_BASE_URL || "http://localhost:3000";
const response = await fetch(new URL("/api/openapi", baseUrl), { signal: AbortSignal.timeout(30000) });
assert.equal(response.status, 200, "Start the app before running docs:check.");
const spec = await response.json();
assert.equal(spec.openapi, "3.1.0");

async function routeFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.filter((entry) => entry.isDirectory()).map((entry) => routeFiles(path.join(directory, entry.name))));
  return [...entries.filter((entry) => entry.isFile() && entry.name === "route.ts").map((entry) => path.join(directory, entry.name)), ...nested.flat()];
}

const implemented = new Set();
for (const file of await routeFiles(path.join(root, "app"))) {
  const url = "/" + path.relative(path.join(root, "app"), path.dirname(file)).split(path.sep)
    .filter((segment) => !/^\(.*\)$/.test(segment)).map((segment) => segment.replace(/^\[(\w+)\]$/, "{$1}")).join("/");
  // Swagger's JavaScript asset is a UI implementation detail, not an API operation.
  if (url.startsWith("/api-docs/")) continue;
  const source = await readFile(file, "utf8");
  for (const method of ["get", "post", "put", "patch", "delete", "head", "options"]) {
    const name = method.toUpperCase();
    const declaration = new RegExp(`export\\s+(?:async\\s+)?function\\s+${name}\\b|export\\s+(?:const|let)\\s+${name}\\b|export\\s*\\{[^}]*\\b${name}\\b[^}]*\\}`);
    if (declaration.test(source)) implemented.add(`${method} ${url}`);
  }
}
const documented = new Set();
const operationIds = new Set();
for (const [url, operations] of Object.entries(spec.paths)) {
  for (const [method, operation] of Object.entries(operations)) {
    if (!["get", "post", "put", "patch", "delete", "head", "options"].includes(method)) continue;
    documented.add(`${method} ${url}`);
    assert(operation.operationId, `${method} ${url} needs an operationId.`);
    assert(!operationIds.has(operation.operationId), `Duplicate operationId: ${operation.operationId}`);
    operationIds.add(operation.operationId);
    assert(Object.keys(operation.responses || {}).length > 0, `${method} ${url} needs responses.`);
  }
}
assert.deepEqual([...documented].sort(), [...implemented].sort(), "Document every implemented route/method and remove documentation for unimplemented routes.");

function checkReferences(value) {
  if (!value || typeof value !== "object") return;
  if (value.$ref) {
    assert(value.$ref.startsWith("#/"), `Unexpected external reference: ${value.$ref}`);
    let target = spec;
    for (const part of value.$ref.slice(2).split("/")) target = target?.[part.replace(/~1/g, "/").replace(/~0/g, "~")];
    assert(target, `Unresolved schema reference: ${value.$ref}`);
  }
  for (const child of Object.values(value)) checkReferences(child);
}
checkReferences(spec);
assert.equal(spec.components.schemas.ProfilePatchRequest.additionalProperties, false);
assert.equal(spec.components.schemas.ProfilePatchRequest.minProperties, 1);
assert.equal(spec.components.schemas.PhotoUploadRequest.properties.size.maximum, 5242880);
const updatedAt = spec.components.schemas.ResearcherProfileResult.properties.profile.properties.updatedAt;
assert(new RegExp(updatedAt.pattern).test("2026-12-03T12:00:00+00:00"), "Accept the timezone offsets returned by Postgres.");
console.log(`API docs check passed: ${documented.size} operations, unique IDs, resolved references, and profile validation constraints.`);
