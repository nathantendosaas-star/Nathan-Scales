import { test } from "node:test";
import * as assert from "node:assert/strict";
import { buildAuditReport } from "../src/lib/audit-engine";

test("missing provider data is never replaced with illustrative scores", () => {
  const report = buildAuditReport({
    website: "https://example.com", mobile: null, desktop: null, scrapedMarkdown: null,
    pageSpeedAvailable: false, decodoAvailable: false,
  });
  assert.equal(report.overallScore, null);
  assert.deepEqual(report.categories.map((item) => item.score), [null, null, null]);
  assert.ok(report.categories.every((item) => item.status === "not_assessed" || item.checks.some((check) => check.status === "not_assessed")));
  assert.ok(report.limitations.length >= 2);
});

test("real provider scores and page signals produce deterministic categories", () => {
  const lighthouse = {
    categories: { performance: { score: 0.83 }, seo: { score: 0.71 } },
    audits: {
      "largest-contentful-paint": { title: "Largest contentful paint", score: 0.8, displayValue: "2.4 s", description: "Improve the largest contentful paint." },
      "cumulative-layout-shift": { title: "Layout stability", score: 1, displayValue: "0" },
      "total-blocking-time": { title: "Main-thread blocking", score: 0.7, displayValue: "300 ms", description: "Reduce blocking time." },
      "first-contentful-paint": { title: "First contentful paint", score: 0.9, displayValue: "1.8 s" },
      "speed-index": { title: "Speed index", score: 0.8, displayValue: "3.0 s" },
      "document-title": { title: "Document title", score: 1 },
      "meta-description": { title: "Meta description", score: 0.5, description: "Add a concise description." },
    },
  };
  const report = buildAuditReport({
    website: "https://example.com", mobile: lighthouse, desktop: null,
    scrapedMarkdown: "Contact us today. [Book now](https://example.com/book) Email: hello@example.com mailto:hello@example.com https://instagram.com/example",
    pageSpeedAvailable: true, decodoAvailable: true,
  });
  assert.equal(report.categories[0].score, 83);
  assert.equal(report.categories[1].score, 71);
  assert.equal(report.categories[2].score, 100);
  assert.equal(report.overallScore, 85);
  assert.equal(report.sources.pageSpeed, true);
  assert.equal(report.sources.decodo, true);
  assert.ok(report.priorityActions.length > 0);
});
