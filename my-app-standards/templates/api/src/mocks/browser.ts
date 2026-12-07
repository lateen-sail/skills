import { setupWorker } from "msw/browser";
import { handlers } from "./handlers";
import { scenarios } from "./scenarios";

export const worker = setupWorker(...handlers);

export function useScenario(name: string | null) {
  if (name && name in scenarios) worker.use(...scenarios[name as keyof typeof scenarios]);
}
