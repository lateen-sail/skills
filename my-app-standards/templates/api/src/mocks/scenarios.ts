import { delay, http, HttpResponse } from "msw";
import empty from "../../../fixtures/<API>/<エンドポイント>/empty.json";
import error from "../../../fixtures/<API>/<エンドポイント>/error.json";

const base = import.meta.env.VITE_<API>_BASE;

export const scenarios = {
  empty: [http.get(`${base}/<パス>`, () => HttpResponse.json(empty))],
  error: [http.get(`${base}/<パス>`, () => HttpResponse.json(error, { status: 400 }))],
  network: [http.get(`${base}/<パス>`, () => HttpResponse.error())],
  slow: [
    http.get(`${base}/<パス>`, async () => {
      await delay(3000);
    }),
  ],
};
