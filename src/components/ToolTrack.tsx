"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { track } from "@/lib/track";

/**
 * Network event standard for a tool page: `tool_opened{tool}` once when the page
 * shows, and — when `used` — `tool_used{tool, action:"input"}` once per page view
 * on the visitor's first edit of any field inside it. Only the tool's slug is
 * sent: never a field value, never what the visitor typed.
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
  const usedSent = useRef(false);
  useEffect(() => {
    track("tool_opened", { item: tool }, { tool });
  }, [tool]);

  if (!children) return null;
  const onEdit = () => {
    if (!used || usedSent.current) return;
    usedSent.current = true;
    track("tool_used", { item: tool, action: "input" }, { tool, action: "input" });
  };
  return (
    <div onChangeCapture={onEdit} onInputCapture={onEdit}>
      {children}
    </div>
  );
}
