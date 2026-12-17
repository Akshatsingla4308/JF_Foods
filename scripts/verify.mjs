// Run with npm test after installing dependencies. No real emails are sent.
import ts from "typescript";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const root = process.cwd();
const cache = new Map();
function load(file) {
  file = path.resolve(file);
  if (cache.has(file)) return cache.get(file).exports;
  const source = fs.readFileSync(file, "utf8");
  const compiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
      jsx: ts.JsxEmit.ReactJSX,
    },
    reportDiagnostics: true,
  });
  assert.equal(
    compiled.diagnostics?.filter(
      (d) => d.category === ts.DiagnosticCategory.Error,
    ).length,
    0,
    `Syntax: ${file}`,
  );
  const loaded = { exports: {} };
  cache.set(file, loaded);
  const localRequire = (id) => {
    if (id.startsWith("@/"))
      return load(path.join(root, "src", id.slice(2) + ".ts"));
    if (id.startsWith("."))
      return load(path.resolve(path.dirname(file), id + ".ts"));
    return require(id);
  };
  vm.runInThisContext(
    `(function(require,module,exports){${compiled.outputText}\n})`,
    { filename: file },
  )(localRequire, loaded, loaded.exports);
  return loaded.exports;
}
const { validateEnquiry } = load("src/lib/enquiry.ts");
const data = {
  name: "QA Test",
  email: "qa@example.com",
  phone: "+91 90000 00000",
  company: "QA Company",
  country: "India",
  product: "Alphonso Mango Pulp",
  message: "Test enquiry for validation only.",
};
assert.deepEqual(validateEnquiry(data).errors, {});
assert.equal(Object.keys(validateEnquiry({}).errors).length, 7);
assert.ok(validateEnquiry({ ...data, email: "broken" }).errors.email);
assert.ok(
  validateEnquiry({ ...data, message: "a".repeat(4001) }).errors.message,
);
assert.ok(
  validateEnquiry({ ...data, product: "bad\r\nheader" }).errors.product,
);
assert.ok(validateEnquiry({ ...data, phone: "invalid" }).errors.phone);
const { products, categories, corporateRoutes } = load("src/lib/content.ts");
assert.equal(new Set(products.map((p) => p.slug)).size, products.length);
for (const p of products) {
  assert.ok(p.source && p.description && p.name);
  assert.ok(p.categories.every((c) => categories.some((x) => x.slug === c)));
  assert.ok(
    !p.description.includes("is part of Jadli Foods’ fruit pulp"),
    "Unmigrated description: " + p.slug,
  );
}
const config = load("next.config.ts").default;
const redirects = await config.redirects();
const routes = new Set([
  "/",
  "/products",
  "/mansa",
  "/frozen-foods",
  "/privacy",
  ...corporateRoutes.map((r) => "/" + r.slug),
  ...categories.map((c) => "/products/category/" + c.slug),
  ...products.map((p) => "/products/" + p.slug),
]);
for (const r of redirects) {
  assert.ok(routes.has(r.destination), "Redirect destination " + r.destination);
  assert.notEqual(r.source, r.destination);
}
const { POST } = load("src/app/api/enquiry/route.ts");
const oldEnv = { ...process.env };
process.env.NEXT_PUBLIC_SITE_URL = "http://localhost:3000";
delete process.env.RESEND_API_KEY;
delete process.env.ENQUIRY_FROM;
delete process.env.ENQUIRY_TO;
const payload = { ...data, startedAt: Date.now() - 5000, website: "" };
let n = 0;
function req(body = payload, origin = "http://localhost:3000", key) {
  return new Request("http://localhost:3000/api/enquiry", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      origin,
      "idempotency-key":
        key || `00000000-0000-4000-8000-${String(++n).padStart(12, "0")}`,
    },
    body: JSON.stringify(body),
  });
}
assert.equal((await POST(req(payload, "https://evil.example"))).status, 403);
assert.equal((await POST(req({ ...payload, website: "spam" }))).status, 400);
assert.equal((await POST(req({ ...payload, email: "invalid" }))).status, 422);
assert.equal(
  (await POST(req({ ...payload, message: "x".repeat(17000) }))).status,
  413,
);
assert.equal(
  (await POST(req({ ...payload, startedAt: Date.now() }))).status,
  400,
);
assert.equal((await POST(req())).status, 503);
const originalFetch = globalThis.fetch;
process.env.RESEND_API_KEY = "test-only";
process.env.ENQUIRY_FROM = "QA <qa@example.com>";
process.env.ENQUIRY_TO = "qa@example.com";
let sentCount = 0;
globalThis.fetch = async () => {
  sentCount++;
  return Response.json({ id: "mock-delivery-id" });
};
const key = "00000000-0000-4000-8000-999999999999";
assert.equal((await POST(req(payload, undefined, key))).status, 200);
assert.equal((await POST(req(payload, undefined, key))).status, 200);
assert.equal(sentCount, 1, "Idempotency should avoid duplicate delivery");
globalThis.fetch = async () =>
  Response.json({ error: "mock" }, { status: 500 });
assert.equal(
  (await POST(req({ ...payload, email: "failure@example.com" }))).status,
  502,
);
globalThis.fetch = originalFetch;
for (const key of Object.keys(process.env))
  if (!(key in oldEnv)) delete process.env[key];
Object.assign(process.env, oldEnv);
const assetMap = JSON.parse(fs.readFileSync("src/lib/asset-map.json", "utf8"));
for (const [source, local] of Object.entries(assetMap))
  assert.ok(
    fs.existsSync(path.join(root, "public", local)),
    `Missing image: ${source}`,
  );
for (const product of products)
  if (product.image)
    assert.ok(assetMap[product.image], `Image not migrated: ${product.name}`);
function checkSyntax(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) checkSyntax(file);
    else if (/\.(ts|tsx)$/.test(file)) {
      const result = ts.transpileModule(fs.readFileSync(file, "utf8"), {
        fileName: file,
        compilerOptions: {
          jsx: ts.JsxEmit.ReactJSX,
          target: ts.ScriptTarget.ES2022,
        },
        reportDiagnostics: true,
      });
      assert.equal(
        result.diagnostics?.filter(
          (d) => d.category === ts.DiagnosticCategory.Error,
        ).length,
        0,
        `Syntax error: ${file}`,
      );
    }
  }
}
checkSyntax("src");
const { contentReview } = await import("./source-inventory.mjs");
fs.writeFileSync(
  "content-inventory.json",
  JSON.stringify(
    {
      ...contentReview,
      routes: redirects.map((r) => ({
        source: "https://www.jadlifoods.com" + r.source,
        destination: r.destination,
      })),
      products: products.map((p) => ({
        name: p.name,
        source: "https://www.jadlifoods.com/" + p.source,
        destination: "/products/" + p.slug,
      })),
      imageCount: Object.keys(assetMap).length,
    },
    null,
    2,
  ),
);
console.log(
  `PASS: all TS/TSX syntax and ${Object.keys(assetMap).length} local image references; content-inventory.json generated.`,
);
console.log(
  `PASS: validation, API origin/spam/size checks, unconfigured delivery, mocked success/failure, idempotency; ${products.length} product records and ${redirects.length} redirect destinations.`,
);
