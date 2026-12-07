import { Link, Outlet } from "@tanstack/react-router";

export function RootLayout() {
  return (
    <div className="grid gap-4 p-4">
      <nav className="flex gap-4">
        <Link to="/">ホーム</Link>
        <Link to="/search" search={{ q: "物価" }}>
          検索
        </Link>
      </nav>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
