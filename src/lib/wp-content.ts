export interface WpPageData {
  id: number;
  slug: string;
  title: string;
  link: string;
  type: "page" | "post" | "ajde_events" | "3d-flip-book";
  date: string;
  modified: string;
  cleanHtml: string;
  extractedPdfs: { label: string; url: string }[];
  extractedImages: string[];
  meta?: { label: string; value: string }[];
  embedUrl?: string;
}

const WP_BASE = "https://sjcetpalai.ac.in/wp-json/wp/v2";
const WP_SITE = "https://sjcetpalai.ac.in";

// Events and flipbooks have no REST endpoint on the source site.
// Their sitemaps are the only machine-readable index.
type ArchiveType = "ajde_events" | "3d-flip-book";

export interface WpArchiveEntry {
  slug: string;
  link: string;
  type: ArchiveType;
  path: string;
}

const ARCHIVE_SITEMAPS: Record<ArchiveType, string> = {
  ajde_events: `${WP_SITE}/wp-sitemap-posts-ajde_events-1.xml`,
  "3d-flip-book": `${WP_SITE}/wp-sitemap-posts-3d-flip-book-1.xml`,
};

const ARCHIVE_PREFIX: Record<ArchiveType, string> = {
  ajde_events: "events",
  "3d-flip-book": "3d-flip-book",
};

let archiveCache: { at: number; items: WpArchiveEntry[] } | null = null;
const ARCHIVE_TTL_MS = 60 * 60 * 1000;

export async function fetchWpArchiveIndex(): Promise<WpArchiveEntry[]> {
  if (archiveCache && Date.now() - archiveCache.at < ARCHIVE_TTL_MS) {
    return archiveCache.items;
  }

  const lists = await Promise.all(
    (Object.keys(ARCHIVE_SITEMAPS) as ArchiveType[]).map(async (type) => {
      try {
        const res = await fetch(ARCHIVE_SITEMAPS[type], { next: { revalidate: 3600 } });
        if (!res.ok) return [] as WpArchiveEntry[];
        const xml = await res.text();
        return Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g)).flatMap((m) => {
          const link = m[1].trim();
          const path = link.replace(/^https?:\/\/[^/]+\//, "").replace(/\/+$/, "");
          let slug = path.split("/").pop() || "";
          try {
            slug = decodeURIComponent(slug);
          } catch {
            // keep the raw slug
          }
          return slug ? [{ slug, link, type, path }] : [];
        });
      } catch {
        return [] as WpArchiveEntry[];
      }
    })
  );

  const items = lists.flat();
  if (items.length > 0) {
    archiveCache = { at: Date.now(), items };
  }
  return items;
}

function humanizeSlug(slug: string): string {
  const text = slug.replace(/[-_]+/g, " ").trim();
  if (!/[a-z]/i.test(text)) return text;
  return text.replace(/\b[a-z]/g, (c) => c.toUpperCase());
}

function stripTags(html: string): string {
  return decodeHtmlEntities(html.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
}

/** Return the inner HTML of the first div that has the given class. */
function extractDivByClass(html: string, className: string): string {
  const open = new RegExp(`<div[^>]*class=["'][^"']*${className}[^"']*["'][^>]*>`, "i");
  const match = open.exec(html);
  if (!match) return "";
  const start = match.index + match[0].length;
  const divRe = /<div\b|<\/div>/gi;
  divRe.lastIndex = start;
  let depth = 1;
  let m: RegExpExecArray | null;
  while ((m = divRe.exec(html))) {
    if (m[0].toLowerCase() === "</div>") {
      depth -= 1;
      if (depth === 0) return html.slice(start, m.index);
    } else {
      depth += 1;
    }
  }
  return html.slice(start, start + 5000);
}

function extractMetaTag(html: string, property: string): string {
  const m = new RegExp(
    `property=["']${property}["'][^>]*content=["']([^"']*)["']`,
    "i"
  ).exec(html);
  return m ? decodeHtmlEntities(m[1]).trim() : "";
}

function formatEventDate(unixSeconds: number): string {
  return new Date(unixSeconds * 1000).toLocaleDateString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

async function fetchWpArchiveItem(rawPath: string): Promise<WpPageData | null> {
  const path = rawPath.replace(/^\/+|\/+$/g, "");
  const lastSegment = path.split("/").pop() || "";
  const index = await fetchWpArchiveIndex();
  const entry =
    index.find((e) => e.path === path) ||
    index.find((e) => e.slug === lastSegment && path.split("/").length > 1) ||
    index.find((e) => e.slug === lastSegment);
  if (!entry) return null;

  let html = "";
  try {
    const res = await fetch(entry.link, { next: { revalidate: 3600 } });
    if (!res.ok) return null;
    html = await res.text();
  } catch {
    return null;
  }

  const pageTitle = /<title>([^<]*)<\/title>/i.exec(html)?.[1] || "";
  const title =
    extractMetaTag(html, "og:title") ||
    decodeHtmlEntities(pageTitle.replace(/\s*[\u2013\u2014-]\s*SJCET Palai\s*$/i, "").trim()) ||
    humanizeSlug(entry.slug);

  const modified =
    extractMetaTag(html, "article:modified_time") ||
    extractMetaTag(html, "og:updated_time");

  const meta: { label: string; value: string }[] = [];
  let cleanHtml = "";
  const extractedImages = new Set<string>();
  const ogImage = extractMetaTag(html, "og:image");
  if (ogImage) extractedImages.add(ogImage);

  if (entry.type === "ajde_events") {
    const times = /data-time="(\d+)-(\d+)"/.exec(html);
    if (times) {
      meta.push({ label: "Date", value: formatEventDate(Number(times[1])) });
    }
    const timeText = /class=['"][^'"]*evo_time[^'"]*['"][\s\S]{0,700}?<p>([\s\S]*?)<\/p>/i.exec(
      html
    )?.[1];
    if (timeText) {
      const value = stripTags(timeText.replace(/<em[\s\S]*?<\/em>/i, "")).replace(/\s*IST\s*$/i, "").trim();
      if (value) meta.push({ label: "Time", value });
    }
    const location = /evo_location_name['"]>([\s\S]*?)<\/p>/i.exec(html)?.[1];
    if (location && stripTags(location)) {
      meta.push({ label: "Venue", value: stripTags(location) });
    }
    const organizer = /evo_card_organizer_name_t['"]>([\s\S]*?)<\/span>/i.exec(html)?.[1];
    if (organizer && stripTags(organizer)) {
      meta.push({ label: "Organiser", value: stripTags(organizer) });
    }

    const description = extractDivByClass(html, "eventon_desc_in");
    if (description) {
      cleanHtml = cleanWpHtml(description).cleanHtml;
    }
  }

  return {
    id: 0,
    slug: entry.slug,
    title,
    link: entry.link,
    type: entry.type,
    date: "",
    modified,
    cleanHtml,
    extractedPdfs: [],
    extractedImages: Array.from(extractedImages),
    meta: meta.length > 0 ? meta : undefined,
    embedUrl: entry.type === "3d-flip-book" ? entry.link : undefined,
  };
}

function decodeHtmlEntities(str: string): string {
  return str
    .replace(/&#8211;/g, "–")
    .replace(/&#8212;/g, "—")
    .replace(/&#8217;/g, "'")
    .replace(/&#8220;/g, '"')
    .replace(/&#8221;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function cleanWpHtml(rawHtml: string): {
  cleanHtml: string;
  extractedPdfs: { label: string; url: string }[];
  extractedImages: string[];
} {
  let html = rawHtml || "";

  // Extract PDF / DOCX / XLSX links before stripping tags
  const pdfMap = new Map<string, string>();
  const linkRegex = /<a\b[^>]*href=["']([^"']+\.(?:pdf|docx?|xlsx?))["'][^>]*>([\s\S]*?)<\/a>/gi;
  let match: RegExpExecArray | null;
  while ((match = linkRegex.exec(html)) !== null) {
    const url = match[1];
    const labelText = decodeHtmlEntities(match[2].replace(/<[^>]+>/g, "").trim());
    const fallbackName = decodeURIComponent(url.split("/").pop() || "Document").replace(
      /[-_]/g,
      " "
    );
    if (!pdfMap.has(url)) {
      pdfMap.set(url, labelText && labelText.length > 2 ? labelText : fallbackName);
    }
  }

  // Also detect bare PDF URLs in shortcodes / flipbook embeds
  const barePdfRegex = /(https?:\/\/sjcetpalai\.ac\.in\/wp-content\/uploads\/[^\s"'<>]+\.(?:pdf|docx?|xlsx?))/gi;
  while ((match = barePdfRegex.exec(html)) !== null) {
    const url = match[1];
    if (!pdfMap.has(url)) {
      const fallbackName = decodeURIComponent(url.split("/").pop() || "Document").replace(
        /[-_]/g,
        " "
      );
      pdfMap.set(url, fallbackName);
    }
  }

  // Extract images
  const imageSet = new Set<string>();
  const imgRegex = /<img\b[^>]*src=["']([^"']+)["'][^>]*>/gi;
  while ((match = imgRegex.exec(html)) !== null) {
    const src = match[1];
    if (src && !src.includes("data:image")) {
      imageSet.add(src);
    }
  }

  // Strip Avada / Fusion / Visual Composer / plugin shortcodes cleanly while keeping inner text
  html = html
    .replace(/\[\/?fusion_[^\]]*\]/gi, "")
    .replace(/\[\/?vc_[^\]]*\]/gi, "")
    .replace(/\[\/?table[^\]]*\]/gi, "")
    .replace(/\[\/?3d-flip-book[^\]]*\]/gi, "")
    .replace(/\[\/?layerslider[^\]]*\]/gi, "")
    .replace(/\[\/?add_eventon[^\]]*\]/gi, "")
    .replace(/\[\/?a-team-showcase[^\]]*\]/gi, "")
    .replace(/\[\/?contact-form-7[^\]]*\]/gi, "")
    .replace(/\[\/?wpforms[^\]]*\]/gi, "")
    .replace(/\[\/?sp_wpcarousel[^\]]*\]/gi, "")
    .replace(/\[\/?rev_slider[^\]]*\]/gi, "")
    .replace(/\[\/?gallery[^\]]*\]/gi, "")
    .replace(/\[\/?caption[^\]]*\]/gi, "")
    .replace(/\[\/?su_[^\]]*\]/gi, "");

  // Remove inline style attributes and script/style tags so Apple typography applies uniformly
  html = html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/\sstyle=(["'])[\s\S]*?\1/gi, "")
    .replace(/\sclass=(["'])[\s\S]*?\1/gi, "");

  // Give every image an alt attribute; some WordPress articles ship <img> with no alt or an empty one
  html = html.replace(/<img\b[^>]*>/gi, (tag) => {
    const altMatch = tag.match(/\balt=(["'])([\s\S]*?)\1/i);
    if (altMatch && altMatch[2].trim()) return tag;
    const srcMatch = tag.match(/\bsrc=["']([^"']+)["']/i);
    let fallback = "SJCET Palai";
    if (srcMatch) {
      const fileName = decodeURIComponent(srcMatch[1].split("/").pop() || "")
        .replace(/\.[a-z0-9]+$/i, "")
        .replace(/-\d{2,5}x\d{2,5}$/i, "")
        .replace(/[-_]+/g, " ")
        .replace(/\s+/g, " ")
        .trim();
      if (fileName.length > 2) fallback = `SJCET Palai — ${fileName}`;
    }
    const safeAlt = fallback.replace(/"/g, "&quot;");
    if (altMatch) {
      return tag.replace(/\balt=(["'])[\s\S]*?\1/i, `alt="${safeAlt}"`);
    }
    return tag.replace(/\s*\/?>$/, (end) => ` alt="${safeAlt}"${end}`);
  });

  // Rewrite internal sjcetpalai.ac.in page links (non-wp-content) to local routes
  html = html.replace(
    /href=["']https?:\/\/sjcetpalai\.ac\.in\/(?!wp-content\/)([^"']*?)["']/gi,
    (_full, pathPart: string) => {
      const cleanPath = pathPart.replace(/\/+$/, "");
      return `href="/${cleanPath}"`;
    }
  );

  return {
    cleanHtml: html.trim(),
    extractedPdfs: Array.from(pdfMap.entries()).map(([url, label]) => ({
      url,
      label,
    })),
    extractedImages: Array.from(imageSet),
  };
}

export async function fetchWpItemBySlug(slug: string): Promise<WpPageData | null> {
  const cleanSlug = encodeURIComponent(slug.replace(/^\/+|\/+$/g, ""));
  if (!cleanSlug) return null;

  const rawPath = slug.replace(/^\/+|\/+$/g, "");
  const isArchivePath = /^(events|3d-flip-book)\//.test(rawPath);
  if (isArchivePath) {
    const archiveItem = await fetchWpArchiveItem(rawPath);
    if (archiveItem) return archiveItem;
  }

  const endpoints: { type: WpPageData["type"]; url: string }[] = [
    { type: "page", url: `${WP_BASE}/pages?slug=${cleanSlug}&_fields=id,slug,title,link,date,modified,content` },
    { type: "post", url: `${WP_BASE}/posts?slug=${cleanSlug}&_fields=id,slug,title,link,date,modified,content` },
  ];

  for (const ep of endpoints) {
    try {
      const res = await fetch(ep.url, {
        next: { revalidate: 3600 },
        headers: { Accept: "application/json" },
      });
      if (!res.ok) continue;
      const arr = await res.json();
      if (Array.isArray(arr) && arr.length > 0) {
        const item = arr[0];
        const rawHtml = item?.content?.rendered || "";
        const { cleanHtml, extractedPdfs, extractedImages } = cleanWpHtml(rawHtml);

        // If 3d-flip-book or shortcode-heavy page has empty HTML or missing PDFs, inspect full page HTML
        if (ep.type === "3d-flip-book" || (!cleanHtml && extractedPdfs.length === 0)) {
          try {
            const pageUrl = item.link || `https://sjcetpalai.ac.in/${cleanSlug}/`;
            const htmlRes = await fetch(pageUrl, { next: { revalidate: 3600 } });
            if (htmlRes.ok) {
              const fullHtml = await htmlRes.text();
              const extra = cleanWpHtml(fullHtml);
              const existingUrls = new Set(extractedPdfs.map((p) => p.url));
              for (const pdf of extra.extractedPdfs) {
                if (!existingUrls.has(pdf.url)) {
                  extractedPdfs.push(pdf);
                }
              }
            }
          } catch {
            // Ignore fallback error
          }
        }

        return {
          id: item.id,
          slug: item.slug,
          title: decodeHtmlEntities(item?.title?.rendered || slug),
          link: item.link || `https://sjcetpalai.ac.in/${slug}/`,
          type: ep.type,
          date: item.date || "",
          modified: item.modified || "",
          cleanHtml,
          extractedPdfs,
          extractedImages,
        };
      }
    } catch {
      // Try next endpoint
    }
  }

  // Events and flipbooks live outside the WordPress REST API, look them up by slug
  return fetchWpArchiveItem(rawPath);
}

export async function fetchWpDirectorySlice(
  type: "pages" | "posts" | "ajde_events" | "3d-flip-book",
  page = 1,
  perPage = 50,
  search = ""
): Promise<{
  items: { id: number; slug: string; title: string; modified: string; path: string }[];
  total: number;
  totalPages: number;
}> {
  if (type === "ajde_events" || type === "3d-flip-book") {
    const index = await fetchWpArchiveIndex();
    const q = search.trim().toLowerCase();
    const filtered = index
      .filter((e) => e.type === type)
      .filter(
        (e) => !q || e.slug.toLowerCase().includes(q) || humanizeSlug(e.slug).toLowerCase().includes(q)
      );
    const total = filtered.length;
    const start = (page - 1) * perPage;
    return {
      items: filtered.slice(start, start + perPage).map((e, i) => ({
        id: start + i + 1,
        slug: e.slug,
        title: humanizeSlug(e.slug),
        modified: "",
        path: `/${e.path}`,
      })),
      total,
      totalPages: Math.ceil(total / perPage),
    };
  }

  try {
    const q = search ? `&search=${encodeURIComponent(search)}` : "";
    const url = `${WP_BASE}/${type}?per_page=${perPage}&page=${page}${q}&_fields=id,slug,title,modified`;
    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) return { items: [], total: 0, totalPages: 0 };
    const total = Number(res.headers.get("x-wp-total") || "0");
    const totalPages = Number(res.headers.get("x-wp-totalpages") || "0");
    const data = await res.json();
    return {
      items: Array.isArray(data)
        ? data.map((d) => ({
            id: d.id,
            slug: d.slug,
            title: decodeHtmlEntities(d?.title?.rendered || d.slug),
            modified: d.modified || "",
            path: `/${d.slug}`,
          }))
        : [],
      total,
      totalPages,
    };
  } catch {
    return { items: [], total: 0, totalPages: 0 };
  }
}
