export type AuditStatus = "good" | "warning" | "critical" | "not_assessed";

export type AuditCheck = {
  id: string;
  title: string;
  status: AuditStatus;
  score: number | null;
  summary: string;
  detail: string;
  recommendation: string;
  source: string;
};

export type AuditCategory = {
  id: "website" | "search" | "acquisition";
  label: string;
  score: number | null;
  status: AuditStatus;
  summary: string;
  checks: AuditCheck[];
};

export type AuditReportData = {
  version: 1;
  generatedAt: string;
  website: string;
  overallScore: number | null;
  categories: AuditCategory[];
  priorityActions: string[];
  sources: { pageSpeed: boolean; decodo: boolean };
  limitations: string[];
};

type LighthouseResult = {
  categories?: Record<string, { score?: number | null }>;
  audits?: Record<string, {
    title?: string;
    description?: string;
    explanation?: string;
    displayValue?: string;
    score?: number | null;
    scoreDisplayMode?: string;
  }>;
};

function scoreStatus(score: number | null): AuditStatus {
  if (score === null || !Number.isFinite(score)) return "not_assessed";
  if (score >= 85) return "good";
  if (score >= 50) return "warning";
  return "critical";
}

function categorySummary(label: string, score: number | null): string {
  if (score === null) return "We could not measure this area with the available audit sources.";
  if (score >= 85) return label + " has a strong measured foundation. Keep monitoring it as the site changes.";
  if (score >= 50) return label + " has a workable foundation, with specific opportunities worth addressing.";
  return label + " has issues that may be creating friction for visitors or search engines.";
}

function lighthouseScore(result: LighthouseResult | null, category: string): number | null {
  const raw = result?.categories?.[category]?.score;
  return typeof raw === "number" && Number.isFinite(raw) ? Math.round(raw * 100) : null;
}

function lighthouseCheck(result: LighthouseResult | null, id: string, fallbackTitle: string, source: string): AuditCheck {
  const audit = result?.audits?.[id];
  if (!audit || typeof audit.score !== "number" || !Number.isFinite(audit.score)) {
    return {
      id, title: fallbackTitle, status: "not_assessed", score: null,
      summary: "Not assessed by the available report.",
      detail: "The audit provider did not return a usable result for this check.",
      recommendation: "No action is recommended until this check can be measured.", source,
    };
  }
  const score = Math.round(audit.score * 100);
  const status = scoreStatus(score);
  const detail = audit.explanation || audit.description || audit.displayValue || "The provider returned a score for this check.";
  const recommendation = status === "good"
    ? "Keep this element consistent as the website evolves."
    : (audit.description || audit.explanation || "Review this element and address the issue identified by the audit.");
  return {
    id, title: audit.title || fallbackTitle, status, score,
    summary: audit.displayValue || (status === "good" ? "Passed" : "Needs review"),
    detail, recommendation, source,
  };
}

function acquisitionChecks(markdown: string | null): AuditCheck[] {
  if (!markdown || markdown.trim().length < 80) {
    return [{
      id: "page-content", title: "Website content availability", status: "not_assessed", score: null,
      summary: "Not assessed",
      detail: "The website content source did not return enough readable page content to assess the enquiry journey.",
      recommendation: "Retry the scan or review the contact journey manually.",
      source: "Decodo Web Data API",
    }];
  }
  const checks: Array<{ id: string; title: string; pattern: RegExp; recommendation: string }> = [
    {
      id: "clear-next-step", title: "Clear next step for visitors",
      pattern: /\[[^\]]*(contact|book|call|quote|enquir|appointment|get started)[^\]]*\]\([^)]+\)|\b(book now|contact us|get in touch|request a quote|make an appointment|get started)\b/i,
      recommendation: "Make one primary action obvious, such as booking, calling, requesting a quote or sending an enquiry.",
    },
    {
      id: "contact-options", title: "Contact information",
      pattern: /\b(contact|call us|phone|email|whatsapp|reach us|get in touch)\b/i,
      recommendation: "Make the preferred contact method and response expectations easy to find.",
    },
    {
      id: "direct-contact-link", title: "Direct contact links",
      pattern: /mailto:|tel:|wa\.me\/|api\.whatsapp\.com\/send/i,
      recommendation: "Where appropriate, add tap-to-call, email or WhatsApp links so mobile visitors can contact you in one step.",
    },
    {
      id: "social-destinations", title: "Social profile connections",
      pattern: /instagram\.com|facebook\.com|tiktok\.com|linkedin\.com/i,
      recommendation: "Connect relevant social profiles to the website so visitors can verify your work and continue the conversation.",
    },
  ];
  return checks.map((check) => {
    const passed = check.pattern.test(markdown);
    return {
      id: check.id, title: check.title, status: passed ? "good" : "warning",
      score: passed ? 100 : 0,
      summary: passed ? "A supporting signal was found on the page." : "No clear signal was found in the page content returned for this scan.",
      detail: passed
        ? "This signal was identified in the website content collected for the audit."
        : "This is a content-based signal, not a judgement about the quality of your service or business.",
      recommendation: passed ? "Keep this path visible and easy to use on mobile." : check.recommendation,
      source: "Decodo Web Data API",
    };
  });
}

function average(values: Array<number | null>): number | null {
  const available = values.filter((value): value is number => typeof value === "number" && Number.isFinite(value));
  if (!available.length) return null;
  return Math.round(available.reduce((sum, value) => sum + value, 0) / available.length);
}

export function buildAuditReport(input: {
  website: string;
  mobile: LighthouseResult | null;
  desktop: LighthouseResult | null;
  scrapedMarkdown: string | null;
  pageSpeedAvailable: boolean;
  decodoAvailable: boolean;
}): AuditReportData {
  const primary = input.mobile || input.desktop;
  const performanceScore = lighthouseScore(primary, "performance");
  const seoScore = lighthouseScore(primary, "seo");
  const websiteChecks = [
    lighthouseCheck(primary, "largest-contentful-paint", "Largest contentful paint", "PageSpeed Insights"),
    lighthouseCheck(primary, "cumulative-layout-shift", "Layout stability", "PageSpeed Insights"),
    lighthouseCheck(primary, "total-blocking-time", "Main-thread blocking", "PageSpeed Insights"),
    lighthouseCheck(primary, "first-contentful-paint", "First contentful paint", "PageSpeed Insights"),
    lighthouseCheck(primary, "speed-index", "Visual loading speed", "PageSpeed Insights"),
  ];
  const searchChecks = [
    lighthouseCheck(primary, "document-title", "Page title", "PageSpeed Insights"),
    lighthouseCheck(primary, "meta-description", "Search description", "PageSpeed Insights"),
    lighthouseCheck(primary, "is-crawlable", "Search engine access", "PageSpeed Insights"),
    lighthouseCheck(primary, "robots-txt", "Robots.txt", "PageSpeed Insights"),
    lighthouseCheck(primary, "canonical", "Canonical URL", "PageSpeed Insights"),
    lighthouseCheck(primary, "structured-data", "Structured data", "PageSpeed Insights"),
    lighthouseCheck(primary, "link-text", "Descriptive link text", "PageSpeed Insights"),
  ];
  const acquisition = acquisitionChecks(input.scrapedMarkdown);
  const acquisitionScore = acquisition.every((item) => item.status === "not_assessed")
    ? null : average(acquisition.map((item) => item.score));
  const categories: AuditCategory[] = [
    {
      id: "website", label: "Website & performance", score: performanceScore, status: scoreStatus(performanceScore),
      summary: categorySummary("Website performance", performanceScore) + (input.mobile ? " Mobile measurements are prioritised." : " Desktop measurements were used because mobile data was unavailable."),
      checks: websiteChecks,
    },
    {
      id: "search", label: "Search visibility", score: seoScore, status: scoreStatus(seoScore),
      summary: categorySummary("Search foundations", seoScore), checks: searchChecks,
    },
    {
      id: "acquisition", label: "Client acquisition", score: acquisitionScore, status: scoreStatus(acquisitionScore),
      summary: categorySummary("The enquiry journey", acquisitionScore), checks: acquisition,
    },
  ];
  const actions = categories.flatMap((category) => category.checks)
    .filter((check) => check.status === "critical" || check.status === "warning")
    .map((check) => check.recommendation)
    .filter((value, index, values) => value && values.indexOf(value) === index)
    .slice(0, 4);
  const limitations: string[] = [];
  if (!input.pageSpeedAvailable) limitations.push("PageSpeed Insights did not return a usable Lighthouse report. Website and search scores may be unavailable.");
  if (!input.decodoAvailable) limitations.push("Decodo website content checks were unavailable. The enquiry journey is marked not assessed rather than guessed.");
  if (!input.mobile && input.desktop) limitations.push("The mobile PageSpeed request did not complete; desktop data is used where available.");
  if (!input.scrapedMarkdown) limitations.push("No readable website content was returned for the content-based enquiry checks.");
  return {
    version: 1, generatedAt: new Date().toISOString(), website: input.website,
    overallScore: average(categories.map((category) => category.score)),
    categories, priorityActions: actions,
    sources: { pageSpeed: input.pageSpeedAvailable, decodo: input.decodoAvailable },
    limitations,
  };
}
