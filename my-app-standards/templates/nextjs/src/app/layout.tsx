import "@/styles/styles.css";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "next-app",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
