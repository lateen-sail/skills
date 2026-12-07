import { describe, expect, it } from "vitest";

import { scenarios } from "@/mocks/scenarios";
import { server } from "@/mocks/server";

const API_BASE = import.meta.env.VITE_<API>_BASE;

// vitest.setup.ts に API 用の初期化を取り込んだ環境で使う。
describe("API の応答の切り替え", () => {
  it("エラーの場面では失敗応答を返す", async () => {
    server.use(...scenarios.error);

    const response = await fetch(`${API_BASE}/<パス>`);

    expect(response.status).toBe(400);
  });

  it("次のテストでは成功応答に戻る", async () => {
    const response = await fetch(`${API_BASE}/<パス>`);

    expect(response.status).toBe(200);
  });
});
