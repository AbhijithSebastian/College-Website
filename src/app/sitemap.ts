import type { MetadataRoute } from "next";
import { fetchWpArchiveIndex } from "@/lib/wp-content";

const SITE_URL = "https://sjcetpalai.ac.in";

const STATIC_ROUTES: string[] = [
  "/",
  "/academic-calendar-autonomous",
  "/adhome",
  "/admission-overview",
  "/aihome",
  "/b-tech-admission",
  "/bank-atm-and-postal-services",
  "/brochures",
  "/cehome",
  "/csehome",
  "/curriculum-autonomous",
  "/cyhome",
  "/directory",
  "/documents",
  "/ecehome",
  "/eeehome",
  "/eshome",
  "/exam-calendar",
  "/exam-controller",
  "/exam-timetable",
  "/exams",
  "/forms",
  "/governing-body",
  "/instructions",
  "/iqac",
  "/iso",
  "/kirf",
  "/leadership",
  "/library-and-information-division",
  "/m-tech-admission",
  "/mba-admission",
  "/mbahome",
  "/mca-admission",
  "/mcahome",
  "/medicare-sjcet",
  "/mehome",
  "/naac",
  "/nba-2",
  "/nirf",
  "/phdprogramme",
  "/policy-documents",
  "/residential-facilities",
  "/results",
  "/sargam",
  "/sdc",
  "/series-exam",
  "/shhome",
  "/sjcet-committee",
  "/sjcet-industrial-consultancy",
  "/sjcet-overview",
  "/sjcet-palai-alumni-association-sjcetpaan",
  "/sjcet-palai-location",
  "/sjcet-palai-placement",
  "/sjcet-palai-scholarships",
  "/student-counseling",
  "/tedxsjcetpalai",
  "/telephone-directory",
  "/transportation-facility",
];

async function fetchWpSlugs(type: "pages" | "posts"): Promise<string[]> {
  const slugs: string[] = [];
  let page = 1;
  let totalPages = 1;
  while (page <= totalPages) {
    try {
      const res = await fetch(
        `https://sjcetpalai.ac.in/wp-json/wp/v2/${type}?per_page=100&page=${page}&_fields=slug`,
        { next: { revalidate: 3600 } }
      );
      if (!res.ok) break;
      totalPages = Number(res.headers.get("x-wp-totalpages") || "1");
      const data = await res.json();
      if (Array.isArray(data)) {
        for (const item of data) {
          if (item?.slug) slugs.push(String(item.slug));
        }
      }
    } catch {
      break;
    }
    page += 1;
  }
  return slugs;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticSet = new Set(STATIC_ROUTES);
  const entries: MetadataRoute.Sitemap = [];

  for (const route of STATIC_ROUTES) {
    entries.push({
      url: `${SITE_URL}${route === "/" ? "" : route}`,
      changeFrequency: "monthly",
      priority: route === "/" ? 1 : 0.7,
    });
  }

  const [pageSlugs, postSlugs, archive] = await Promise.all([
    fetchWpSlugs("pages"),
    fetchWpSlugs("posts"),
    fetchWpArchiveIndex(),
  ]);

  for (const slug of pageSlugs) {
    const path = `/${slug}`;
    if (staticSet.has(path)) continue;
    entries.push({
      url: `${SITE_URL}${path}`,
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  for (const slug of postSlugs) {
    entries.push({
      url: `${SITE_URL}/${slug}`,
      changeFrequency: "monthly",
      priority: 0.5,
    });
  }

  for (const entry of archive) {
    entries.push({
      url: `${SITE_URL}/${entry.path}`,
      changeFrequency: "monthly",
      priority: 0.5,
    });
  }

  return entries;
}