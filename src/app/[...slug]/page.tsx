import React from "react";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { WpPageRenderer } from "@/components/WpPageRenderer";
import { fetchWpItemBySlug } from "@/lib/wp-content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const lastSegment = slug[slug.length - 1];
  const item = await fetchWpItemBySlug(lastSegment);
  return {
    title: item ? item.title : lastSegment.replace(/-/g, " "),
  };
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

