import { expect, test } from "./support/test";

test("[002] ホームを開く", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "ホーム" })).toBeVisible();
});

test("[003] 知らない URL では見つからない画面を表示する", async ({ page }) => {
  await page.goto("/no-such-page");
  await expect(
    page.getByRole("heading", { name: "ページが見つかりません" }),
  ).toBeVisible();
});
