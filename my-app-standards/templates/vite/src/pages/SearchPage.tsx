import { getRouteApi } from "@tanstack/react-router";

const routeApi = getRouteApi("/search");

export function SearchPage() {
  const { q } = routeApi.useSearch();
  return <h1 className="text-2xl">検索結果：{q ?? "なし"}</h1>;
}
