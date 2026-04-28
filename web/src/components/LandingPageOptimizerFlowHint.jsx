import React from "react";

/**
 * Mirrors the Langflow canvas: Growth Hacker persona + execution rules via `{agent}` + `{rules}`, plus GA / Firecrawl / search tools.
 */
export default function LandingPageOptimizerFlowHint() {
  return (
    <p className="sidebar-hint">
      Model: <strong>gpt-4o-mini</strong>. Prompt template merges <code>agent</code> + <code>rules</code>
      (Growth Hacker persona + execution rules such as traffic priority). Tools:{" "}
      <strong>Google Analytics</strong> via Composio (OAuth2), <strong>Firecrawl</strong> action{" "}
      <code>CRAWL</code> (timeout 10), and <strong>Web Search</strong> <code>PERFORM_SEARCH</code>.
      Configure OpenAI, Composio, and Firecrawl API keys inside the flow.
    </p>
  );
}
