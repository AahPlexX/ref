import { useSyncExternalStore } from "react";

const subscribe = (): (() => void) => () => undefined;
const onClient = (): boolean => true;
const onServer = (): boolean => false;

/**
 * False while rendering on the server and during hydration, true afterwards.
 * Lets URL-dependent state start from the pre-rendered default and then adopt
 * the real URL without a hydration mismatch.
 */
export function useHydrated(): boolean {
  return useSyncExternalStore(subscribe, onClient, onServer);
}
