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
}

const WP_BASE = "https://sjcetpalai.ac.in/wp-json/wp/v2";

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

  const endpoints: { type: WpPageData["type"]; url: string }[] = [
    { type: "page", url: `${WP_BASE}/pages?slug=${cleanSlug}&_fields=id,slug,title,link,date,modified,content` },
    { type: "post", url: `${WP_BASE}/posts?slug=${cleanSlug}&_fields=id,slug,title,link,date,modified,content` },
    { type: "ajde_events", url: `${WP_BASE}/ajde_events?slug=${cleanSlug}&_fields=id,slug,title,link,date,modified,content` },
    { type: "3d-flip-book", url: `${WP_BASE}/3d-flip-book?slug=${cleanSlug}&_fields=id,slug,title,link,date,modified,content` },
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

  return null;
}

export async function fetchWpDirectorySlice(
  type: "pages" | "posts" | "ajde_events" | "3d-flip-book",
  page = 1,
  perPage = 50,
  search = ""
): Promise<{ items: { id: number; slug: string; title: string; modified: string }[]; total: number; totalPages: number }> {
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
          }))
        : [],
      total,
      totalPages,
    };
  } catch {
    return { items: [], total: 0, totalPages: 0 };
  }
}
