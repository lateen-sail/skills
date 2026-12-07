import { Link } from "@tanstack/react-router";

export function NotFoundPage() {
  return (
    <div className="grid gap-2">
      <h1 className="text-2xl">ページが見つかりません</h1>
      <p>URL を確かめるか、ホームから探してください。</p>
      <Link to="/">ホームへ戻る</Link>
    </div>
  );
}
