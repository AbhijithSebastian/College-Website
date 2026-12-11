import { NextRequest, NextResponse } from "next/server";
import { fetchWpDirectorySlice } from "@/lib/wp-content";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  if (searchParams.get("counts")) {
    const [pages, posts, events, flipbooks] = await Promise.all([
      fetchWpDirectorySlice("pages", 1, 1),
      fetchWpDirectorySlice("posts", 1, 1),
      fetchWpDirectorySlice("ajde_events", 1, 1),
      fetchWpDirectorySlice("3d-flip-book", 1, 1),
    ]);
    return NextResponse.json({
      pages: pages.total,
      posts: posts.total,
      ajde_events: events.total,
      "3d-flip-book": flipbooks.total,
    });
  }

  const typeParam = searchParams.get("type") || "pages";
  const page = Math.max(1, Number(searchParams.get("page") || "1"));
  const search = searchParams.get("search") || "";

  const allowed = ["pages", "posts", "ajde_events", "3d-flip-book"] as const;
  const type = allowed.includes(typeParam as (typeof allowed)[number])
    ? (typeParam as (typeof allowed)[number])
    : "pages";

  const result = await fetchWpDirectorySlice(type, page, 30, search);
  return NextResponse.json(result);
}

