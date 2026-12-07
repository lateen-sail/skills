import { expect, test } from "./support/test";

test("[002] ホームから検索結果へ移る", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "ホーム" })).toBeVisible();
  await page.getByRole("link", { name: "検索" }).click();
  await expect(
    page.getByRole("heading", { name: "検索結果：物価" }),
  ).toBeVisible();
});

test("[003] 知らない URL では見つからない画面を表示する", async ({ page }) => {
  await page.goto("/no-such-page");
  await expect(
    page.getByRole("heading", { name: "ページが見つかりません" }),
  ).toBeVisible();
});
