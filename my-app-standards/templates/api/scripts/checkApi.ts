import { setTimeout as sleep } from "node:timers/promises";

import type { ZodType } from "zod";

import { <名前>ResponseSchema } from "../src/types/<API>Api";

const BASE = process.env.VITE_<API>_BASE;
const INTERVAL_MS = 3000;

const CHECKS: { name: string; path: string; schema: ZodType }[] = [
  { name: "<エンドポイント>", path: "/<パス>?<条件>", schema: <名前>ResponseSchema },
];

let hasFailure = false;
for (const { name, path, schema } of CHECKS) {
  const response = await fetch(`${BASE}${path}`);
  const result = schema.safeParse(await response.json());
  if (!result.success) {
    hasFailure = true;
    console.error(`${name}: ${result.error.message}`);
  }
  await sleep(INTERVAL_MS);
}
if (hasFailure) process.exit(1);
