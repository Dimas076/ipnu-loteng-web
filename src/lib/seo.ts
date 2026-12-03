const DEFAULT_OG_IMAGE = "/hero-pelantikan.jpg";
const SUPABASE_HOST = "https://awgndfmjxevvjsjhmydj.supabase.co/";

/**
 * Resolves an article or page image into a lightweight Open Graph image URL
 * compatible with WhatsApp, Telegram, Facebook, and X preview crawlers.
 */
export function resolveOgImageUrl(image?: string | null): string {
  const trimmed = image?.trim() || "";
  const source =
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("/")
      ? trimmed
      : DEFAULT_OG_IMAGE;

  if (source.startsWith("/") || source.startsWith(SUPABASE_HOST)) {
    return `/_next/image?url=${encodeURIComponent(source)}&w=1200&q=75`;
  }

  return source;
}

/**
 * Converts HTML or plain article content into a clean single-line excerpt for meta descriptions.
 */
export function buildPlainExcerpt(
  excerpt?: string | null,
  content?: string | null,
  fallback = "Baca warta dan kabar terbaru dari Pimpinan Cabang IPNU Kabupaten Lombok Tengah."
): string {
  const raw = excerpt?.trim() || content || "";
  const plain = raw
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&ldquo;|&rdquo;/gi, '"')
    .replace(/&lsquo;|&rsquo;/gi, "'")
    .replace(/&ndash;/gi, "-")
    .replace(/&mdash;/gi, "-")
    .replace(/\s+/g, " ")
    .trim();

  if (!plain) return fallback;
  if (plain.length <= 160) return plain;

  const sliced = plain.slice(0, 157);
  const lastSpace = sliced.lastIndexOf(" ");
  return (lastSpace > 100 ? sliced.slice(0, lastSpace) : sliced) + "...";
}

/**
 * Generates a clean, URL-safe slug from an article title.
 */
export function slugifyTitle(title: string): string {
  return title
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[–—]/g, "-")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 110)
    .replace(/-+$/, "");
}
