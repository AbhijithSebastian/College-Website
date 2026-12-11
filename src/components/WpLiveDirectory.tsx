"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Search, ChevronRight, Loader2, Globe } from "lucide-react";

type WpType = "pages" | "posts" | "ajde_events" | "3d-flip-book";

interface WpDirItem {
  id: number;
  slug: string;
  title: string;
  modified: string;
  path: string;
}

type WpCounts = Record<WpType, number>;

export function WpLiveDirectory() {
  const [type, setType] = useState<WpType>("pages");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState<WpDirItem[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [counts, setCounts] = useState<WpCounts | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/wp-directory?counts=1")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data) setCounts(data as WpCounts);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `/api/wp-directory?type=${type}&page=${page}&search=${encodeURIComponent(
            search
          )}`
        );
        if (!res.ok) return;
        const data = await res.json();
        if (!cancelled) {
          setItems(data.items || []);
          setTotal(data.total || 0);
          setTotalPages(data.totalPages || 0);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }, 200);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [type, page, search]);

  return (
    <div className="rounded-3xl bg-[#f5f5f7] border border-black/[0.06] p-6 sm:p-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 text-[#0066cc] mb-1">
            <Globe className="h-4 w-4" />
            <span className="text-[11px] font-semibold uppercase tracking-wider">
              Live Sitemap Archive
              {counts
                ? ` (${Object.values(counts).reduce((sum, n) => sum + n, 0)} items)`
                : ""}
            </span>
          </div>
          <h2 className="text-[24px] font-semibold text-[#1d1d1f]">
            Browse All Institutional Pages, Posts, Events &amp; Flipbooks
          </h2>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="h-4 w-4 text-black/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search all pages, posts and events..."
            className="w-full rounded-full bg-white border border-black/[0.1] pl-10 pr-4 py-2 text-[13px] focus:outline-none focus:border-[#0071e3]"
          />
        </div>
      </div>

      {/* Type Tabs */}
      <div className="flex flex-wrap gap-2 mb-5">
        {(
          [
            { id: "pages", label: "Pages" },
            { id: "posts", label: "Posts & Notices" },
            { id: "ajde_events", label: "Events" },
            { id: "3d-flip-book", label: "Newsletters & Flipbooks" },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              setType(t.id);
              setPage(1);
            }}
            className={`rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-colors ${
              type === t.id
                ? "bg-[#1d1d1f] text-white"
                : "bg-white text-black/70 hover:text-[#1d1d1f] border border-black/[0.06]"
            }`}
          >
            {t.label}
            {counts ? ` (${counts[t.id]})` : ""}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="py-12 flex items-center justify-center gap-2 text-[14px] text-black/55">
          <Loader2 className="h-4 w-4 animate-spin" />
          Loading directory...
        </div>
      ) : (
        <>
          <p className="text-[12px] text-black/55 mb-3">
            {total} total entries · Page {page} of {Math.max(1, totalPages)}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {items.map((item) => (
              <Link
                key={item.id}
                href={item.path}
                className="rounded-xl bg-white hover:shadow-xs border border-black/[0.06] px-4 py-3 flex items-center justify-between gap-2 transition-shadow"
              >
                <span className="text-[13.5px] font-medium text-[#1d1d1f] line-clamp-1">
                  {item.title}
                </span>
                <ChevronRight className="h-3.5 w-3.5 text-black/40 shrink-0" />
              </Link>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="rounded-full bg-white border border-black/[0.1] px-4 py-1.5 text-[12.5px] font-medium disabled:opacity-40"
              >
                Previous
              </button>
              <span className="text-[12.5px] text-black/65">
                Page {page} / {totalPages}
              </span>
              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="rounded-full bg-white border border-black/[0.1] px-4 py-1.5 text-[12.5px] font-medium disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

