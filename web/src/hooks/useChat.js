import { useState, useCallback, useRef } from "react";
import { v4 as uuidv4 } from "uuid";
import { runFlow } from "../lib/uplizd";

export function useChat() {
  const [messages, setMessages] = useState([
    {
      id: "welcome",
      role: "assistant",
      text: `Hi! I'm your Landing Page Optimizer Agent.\n\nAsk me to analyze landing performance, crawl pages with Firecrawl, pull GA insights, or research competitors via web search — then translate findings into concrete A/B test ideas.\n\nThe flow on UPLIZD uses gpt-4o-mini with a Growth Hacker-style prompt built from agent + rules text inputs. Configure OpenAI, Composio (Google Analytics OAuth2 + Web Search), and Firecrawl (CRAWL, timeout 10) in the flow editor.`,
      ts: Date.now(),
    },
  ]);
  const [status, setStatus] = useState("idle"); // idle | running | error
  const sessionId = useRef(uuidv4());

  const send = useCallback(async (text) => {
    if (!text.trim() || status === "running") return;

    const userMsg = { id: uuidv4(), role: "user", text: text.trim(), ts: Date.now() };
    setMessages((prev) => [...prev, userMsg]);
    setStatus("running");

    try {
      const { text: reply } = await runFlow(text.trim(), sessionId.current);
      const assistantMsg = {
        id: uuidv4(),
        role: "assistant",
        text: reply || "Flow completed — no text output returned.",
        ts: Date.now(),
      };
      setMessages((prev) => [...prev, assistantMsg]);
      setStatus("idle");
    } catch (err) {
      const errMsg = {
        id: uuidv4(),
        role: "error",
        text: `Error: ${err.message}`,
        ts: Date.now(),
      };
      setMessages((prev) => [...prev, errMsg]);
      setStatus("error");
    }
  }, [status]);

  const reset = useCallback(() => {
    sessionId.current = uuidv4();
    setMessages([]);
    setStatus("idle");
  }, []);

  return { messages, status, send, reset, sessionId: sessionId.current };
}
