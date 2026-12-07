import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithProviders } from "@/test/render";

import NotFound from "./not-found";

describe("NotFound", () => {
  it("[001] ホームへのリンクを表示する", () => {
    renderWithProviders(<NotFound />);
    expect(screen.getByRole("link", { name: "ホームへ戻る" })).toHaveAttribute(
      "href",
      "/",
    );
  });
});
