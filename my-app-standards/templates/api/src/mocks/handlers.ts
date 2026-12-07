import { http, HttpResponse } from "msw";
import success from "../../../fixtures/<API>/<エンドポイント>/success.json";

const base = import.meta.env.VITE_<API>_BASE;

export const handlers = [
  http.get(`${base}/<パス>`, () => HttpResponse.json(success)),
];
