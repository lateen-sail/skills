import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid gap-2 p-4">
      <h1 className="text-2xl">ページが見つかりません</h1>
      <p>URL を確かめるか、ホームから探してください。</p>
      <Link href="/">ホームへ戻る</Link>
    </main>
  );
}
