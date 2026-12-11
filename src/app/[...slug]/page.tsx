import React from "react";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { WpPageRenderer } from "@/components/WpPageRenderer";
import { fetchWpItemBySlug } from "@/lib/wp-content";
import { pageMetadata } from "@/lib/metadata";

/** Turn the first part of a page's text into a short description. */
function summarize(html: string): string {
  const text = html
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z#0-9]+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!text) return "";
  if (text.length <= 155) return text;
  return `${text.slice(0, 155).replace(/\s+\S*$/, "")}…`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const lastSegment = slug[slug.length - 1];
  const item = await fetchWpItemBySlug(lastSegment);
  if (!item) {
    return { title: lastSegment.replace(/-/g, " ") };
  }
  return pageMetadata({
    title: item.title,
    description:
      summarize(item.cleanHtml) || `${item.title} — SJCET Palai, Palai, Kottayam.`,
    path: `/${slug.join("/")}`,
  });
}

export default async function DynamicWpPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  // Support nested WordPress paths like /department/subpage or single slugs
  const candidates = [slug[slug.length - 1], slug.join("/")];

  let item = null;
  for (const candidate of candidates) {
    item = await fetchWpItemBySlug(candidate);
    if (item) break;
  }

  if (!item) {
    notFound();
  }

  return (
    <SiteShell>
      <WpPageRenderer item={item} />
    </SiteShell>
  );
}
