import { useCallback, useEffect, useState } from "react";

export type CopyStatus = "idle" | "copied" | "failed";

export interface CopyState {
  readonly status: CopyStatus;
  readonly copy: (text: string) => Promise<void>;
}

/** Clipboard write with a status that returns to idle after a short confirmation window. */
export function useCopyToClipboard(resetAfterMs = 2500): CopyState {
  const [status, setStatus] = useState<CopyStatus>("idle");

  useEffect(() => {
    if (status === "idle") return undefined;
    const timer = window.setTimeout(() => setStatus("idle"), resetAfterMs);
    return () => window.clearTimeout(timer);
  }, [status, resetAfterMs]);

  const copy = useCallback(async (text: string): Promise<void> => {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }, []);

  return { status, copy };
}
