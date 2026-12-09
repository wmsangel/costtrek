"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { track } from "@/lib/track";

/**
 * Network event standard for a tool page: `tool_opened{tool}` once when the page
 * shows, and — when `used` — `tool_used{tool, action}` once per action per page
 * view:
 *   input    first edit of any field
 *   engaged  edits in a second, different field (the visitor is working with it)
 *   currency the currency selector was changed
 *   schedule the amortization details were opened
 * Only the tool's slug and the action name are sent: never a field value, never
 * what the visitor typed.
 */
export default function ToolTrack({
  tool,
  used = true,
  children,
}: {
  tool: string;
  used?: boolean;
  children?: ReactNode;
}) {
  const sent = useRef(new Set<string>());
  const fields = useRef(new WeakSet<EventTarget>());
  const fieldCount = useRef(0);
  const box = useRef<HTMLDivElement>(null);
  const once = (action: string) => {
    if (!used || sent.current.has(action)) return;
    sent.current.add(action);
    track("tool_used", { item: tool, action }, { tool, action });
  };
  useEffect(() => {
    track("tool_opened", { item: tool }, { tool });
  }, [tool]);
  // `toggle` does not bubble, so listen in the capture phase on the wrapper.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const onToggle = (e: Event) => {
      const d = e.target as HTMLElement;
      if (d.tagName === "DETAILS" && (d as HTMLDetailsElement).open) once("schedule");
    };
    el.addEventListener("toggle", onToggle, true);
    return () => el.removeEventListener("toggle", onToggle, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tool, used]);

  if (!children) return null;
  const onEdit = (e: { target: EventTarget }) => {
    once("input");
    if ((e.target as HTMLElement).tagName === "SELECT") once("currency");
    if (!fields.current.has(e.target)) {
      fields.current.add(e.target);
      fieldCount.current += 1;
      if (fieldCount.current >= 2) once("engaged");
    }
  };
  return (
    <div ref={box} onChangeCapture={onEdit} onInputCapture={onEdit}>
      {children}
    </div>
  );
}
