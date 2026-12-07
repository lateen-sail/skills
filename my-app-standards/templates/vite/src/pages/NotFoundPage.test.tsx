import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithProviders } from "@/test/render";

import { NotFoundPage } from "./NotFoundPage";

describe("NotFoundPage", () => {
  it("[001] ホームへのリンクを表示する", async () => {
    renderWithProviders(<NotFoundPage />);
    expect(
      await screen.findByRole("link", { name: "ホームへ戻る" }),
    ).toHaveAttribute("href", "/");
  });
});
