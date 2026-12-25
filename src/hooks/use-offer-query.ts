import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router";
import { useHydrated } from "@/hooks/use-hydrated";
import {
  defaultQuery,
  parseOfferQuery,
  serializeOfferQuery,
  type OfferQuery,
} from "@/lib/query";

export interface OfferQueryState {
  readonly query: OfferQuery;
  /** Merges a change into the URL. Typing replaces the history entry; choices push one. */
  readonly update: (patch: Partial<OfferQuery>, history: "push" | "replace") => void;
  readonly reset: () => void;
}

/** The URL search string is the only store for search, category and sort state. */
export function useOfferQuery(): OfferQueryState {
  const [params, setParams] = useSearchParams();
  const hydrated = useHydrated();

  const query = useMemo(
    () => (hydrated ? parseOfferQuery(params) : defaultQuery),
    [hydrated, params],
  );

  const update = useCallback(
    (patch: Partial<OfferQuery>, history: "push" | "replace") => {
      setParams(
        (current) => serializeOfferQuery({ ...parseOfferQuery(current), ...patch }),
        { replace: history === "replace" },
      );
    },
    [setParams],
  );

  const reset = useCallback(() => {
    setParams(new URLSearchParams(), { replace: false });
  }, [setParams]);

  return { query, update, reset };
}
