import { map } from "./map";
import { prop } from "./prop";

export const pluck = <K extends keyof any>(
  key: K
): (<T extends Record<K, unknown>>(items: readonly T[]) => T[K][]) => {
  return map(prop<K>(key));
};
