/**
 * Sidebar copy + integrations list (matches the Landing Page Optimizer flow on UPLIZD).
 */

export const BRAND = Object.freeze({
  logoLetters: "LP",
  title: "Landing Page Optimizer Agent",
  poweredBy: "Powered by UPLIZD",
});

/** @type {{ label: string, color: string }[]} */
export const SIDEBAR_TOOLS = Object.freeze([
  { label: "Google Analytics (Composio)", color: "#F9AB00" },
  { label: "Firecrawl (CRAWL)", color: "#6366F1" },
  { label: "Web Search", color: "#888780" },
]);

/** @type {readonly string[]} */
export const QUICK_PROMPTS = Object.freeze([
  "Pull last 30 days GA4 engagement for our homepage vs /pricing — suggest 3 headline A/B hypotheses ranked by traffic impact",
  "Firecrawl our landing URL (timeout mindset) then compare hero + CTA to competitor X based on PERFORM_SEARCH summaries",
  "Analyze bounce on mobile for /demo; propose one layout test and what to measure in GA next sprint",
  "Growth-hacker sweep: GA funnel drop-off → crawl key LP sections → benchmark channel copy via web search",
]);

export const SIDEBAR_SECTION_TOOLS = "Flow tools";
export const SIDEBAR_SECTION_PROMPTS = "Quick prompts";
