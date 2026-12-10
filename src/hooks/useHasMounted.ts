import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

/**
 * React 19 recommended hook for checking if component has mounted on client
 * without causing setState cascading renders or hydration mismatches.
 */
export function useHasMounted(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}
