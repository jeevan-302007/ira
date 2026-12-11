import { assertProductionRuntimeEnv } from "@/lib/env";

export function register() {
  assertProductionRuntimeEnv();
}
