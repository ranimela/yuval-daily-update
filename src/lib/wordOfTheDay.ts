import { unstable_cache } from "next/cache";
import { sanitizeHttpUrl, sanitizePlainText } from "@/lib/sanitize";

export interface WordOfTheDay {
  word: string;
  pronunciation: string | null;
  partOfSpeech: string | null;
  definition: string;
  example: string | null;
  url: string | null;
}

export interface HebrewWordOfTheDay {
  word: string;
  grammar: string | null;
  definition: string;
  url: string | null;
}

function unwrapCdata(value: string): string {
  return value.replace(/^<!\[CDATA\[([\s\S]*?)\]\]>$/i, "$1").trim();
}

function extractTag(block: string, tagName: string): string {
  const match = block.match(new RegExp(`<${tagName}[^>]*>([\\s\\S]*?)<\\/${tagName}>`, "i"));
  return match ? unwrapCdata(match[1].trim()) : "";
}

/**
 * Parse the first <item> from Merriam-Webster's Word of the Day RSS feed.
 */
export function parseMerriamWebsterWotd(xml: string): WordOfTheDay | null {
  const itemMatch = xml.match(/<item[\s>][\s\S]*?<\/item>/i);
  if (!itemMatch) {
    return null;
  }
  const block = itemMatch[0];
  const word = sanitizePlainText(extractTag(block, "title"), 100);
  if (!word) {
    return null;
  }

  const url = sanitizeHttpUrl(extractTag(block, "link"));
  const desc = extractTag(block, "description");

  const pronMatch = desc.match(/\\([^\\]+)\\/);
  const pronunciation = pronMatch ? `\\${sanitizePlainText(pronMatch[1], 60)}\\` : null;

  const posMatch = desc.match(/<em>([^<]{2,30})<\/em>\s*<br\s*\/?>/i);
  const partOfSpeech = posMatch ? sanitizePlainText(posMatch[1], 30) : null;

  // Definition is in the <p> immediately following <em>pos</em><br />
  const defMatch = desc.match(/<em>[^<]+<\/em>\s*<br\s*\/?>\s*<p>([\s\S]*?)<\/p>/i);
  const fallbackDefMatch = desc.match(/<p>\s*<em>[\s\S]*?<\/p>/i);
  const rawDef = defMatch?.[1] ?? fallbackDefMatch?.[0] ?? "";
  const definition = sanitizePlainText(rawDef, 600);

  const exMatch = desc.match(/<p>\s*\/\/\s*([\s\S]*?)<\/p>/i);
  const example = exMatch ? sanitizePlainText(exMatch[1], 400) : null;

  if (!definition) {
    return null;
  }

  return {
    word,
    pronunciation,
    partOfSpeech,
    definition,
    example,
    url,
  };
}

/**
 * Fetch today's Word of the Day from Merriam-Webster RSS once per editionDate.
 */
export async function fetchDailyWordOfTheDay(editionDate: string): Promise<WordOfTheDay> {
  const fallback: WordOfTheDay = {
    word: "ephemeral",
    pronunciation: "\\ih-FEM-er-ul\\",
    partOfSpeech: "adjective",
    definition: "Lasting a very short time.",
    example: "The morning rainbow was ephemeral, fading within minutes.",
    url: "https://www.merriam-webster.com/dictionary/ephemeral",
  };

  const getCached = unstable_cache(
    async (date: string): Promise<WordOfTheDay> => {
      const res = await fetch("https://www.merriam-webster.com/wotd/feed/rss2", {
        headers: {
          Accept: "application/rss+xml, application/xml, text/xml",
          "User-Agent": "YuvalDailyUpdate/1.0 (https://yuval.melameds.net)",
        },
        signal: AbortSignal.timeout(4500),
        cache: "no-store",
      });
      if (!res.ok) {
        throw new Error(`Merriam-Webster RSS HTTP ${res.status} for ${date}`);
      }
      const xml = await res.text();
      const parsed = parseMerriamWebsterWotd(xml);
      if (!parsed) {
        throw new Error(`Merriam-Webster RSS parse failed for ${date}`);
      }
      return parsed;
    },
    ["english-wotd"],
    { revalidate: 86400 }
  );

  try {
    return await getCached(editionDate);
  } catch {
    return fallback;
  }
}

/**
 * Parse the Hebrew Word of the Day block (<article class="wod">) from milononline.net.
 */
export function parseMilonOnlineWotd(html: string): HebrewWordOfTheDay | null {
  const articleMatch = html.match(
    /<article[^>]*class=["'][^"']*\bwod\b[^"']*["'][^>]*>([\s\S]*?)<\/article>/i
  );
  if (!articleMatch) {
    return null;
  }
  const block = articleMatch[1];

  const linkMatch = block.match(
    /<a[^>]*class=["'][^"']*wotd-word-link[^"']*["'][^>]*>([\s\S]*?)<\/a>/i
  );
  const wordRaw =
    linkMatch?.[1] ??
    block.match(/<h2[^>]*>([\s\S]*?)<\/h2>/i)?.[1] ??
    "";
  const word = sanitizePlainText(wordRaw, 80);
  if (!word) {
    return null;
  }

  let url: string | null = null;
  const anchorTagMatch = block.match(
    /<a[^>]*class=["'][^"']*wotd-word-link[^"']*["'][^>]*>/i
  );
  const hrefMatch = anchorTagMatch?.[0].match(/href=["']([^"']+)["']/i);
  if (hrefMatch?.[1]) {
    try {
      url = sanitizeHttpUrl(new URL(hrefMatch[1], "https://www.milononline.net").toString());
    } catch {
      url = null;
    }
  }

  const bodyMatch = block.match(/<p[^>]*class=["'][^"']*\bbody\b[^"']*["'][^>]*>([\s\S]*?)<\/p>/i);
  const definition = sanitizePlainText(bodyMatch?.[1] ?? "", 600);
  if (!definition) {
    return null;
  }

  const gramMatch = block.match(
    /<p[^>]*class=["'][^"']*\bwotd-gram\b[^"']*["'][^>]*>([\s\S]*?)<\/p>/i
  );
  const rawGram = sanitizePlainText(gramMatch?.[1] ?? "", 300).replace(/^\[|\]$/g, "").trim();
  const grammar = rawGram || null;

  return {
    word,
    grammar,
    definition,
    url,
  };
}

/**
 * Extract the untruncated definition from a milononline.net entry page's meta description.
 */
export function parseMilonOnlineEntryDescription(html: string): string | null {
  const metaMatch =
    html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']+)["']/i) ??
    html.match(/<meta[^>]*content=["']([^"']+)["'][^>]*name=["']description["']/i);
  if (!metaMatch?.[1]) {
    return null;
  }
  const cleaned = sanitizePlainText(metaMatch[1], 600)
    .replace(/\s*\|\s*מילון אבניאון\.?$/, "")
    .replace(/^[^:]{1,40}:\s*/, "")
    .trim();
  return cleaned || null;
}

/**
 * Scrape today's Hebrew Word of the Day from milononline.net once per editionDate.
 */
export async function fetchDailyHebrewWordOfTheDay(
  editionDate: string
): Promise<HebrewWordOfTheDay> {
  const fallback: HebrewWordOfTheDay = {
    word: "הַשְׁרָאָה",
    grammar: 'ש"ע; נ\'',
    definition: "התעוררות רוחנית או יצירתית; השפעה מעוררת מחשבה.",
    url: "https://www.milononline.net",
  };

  const getCached = unstable_cache(
    async (date: string): Promise<HebrewWordOfTheDay> => {
      const res = await fetch("https://www.milononline.net", {
        headers: {
          Accept: "text/html,application/xhtml+xml",
          "User-Agent": "YuvalDailyUpdate/1.0 (https://yuval.melameds.net)",
        },
        signal: AbortSignal.timeout(5000),
        cache: "no-store",
      });
      if (!res.ok) {
        throw new Error(`milononline.net HTTP ${res.status} for ${date}`);
      }
      const html = await res.text();
      const parsed = parseMilonOnlineWotd(html);
      if (!parsed) {
        throw new Error(`milononline.net parse failed for ${date}`);
      }

      // Homepage snippet is sometimes ellipsized; try fetching the full meta description if needed.
      if ((parsed.definition.endsWith("…") || parsed.definition.endsWith("...")) && parsed.url) {
        try {
          const entryRes = await fetch(parsed.url, {
            headers: {
              Accept: "text/html,application/xhtml+xml",
              "User-Agent": "YuvalDailyUpdate/1.0 (https://yuval.melameds.net)",
            },
            signal: AbortSignal.timeout(3000),
            cache: "no-store",
          });
          if (entryRes.ok) {
            const entryHtml = await entryRes.text();
            const fullDef = parseMilonOnlineEntryDescription(entryHtml);
            if (fullDef && fullDef.length >= parsed.definition.length) {
              return { ...parsed, definition: fullDef };
            }
          }
        } catch {
          // Keep the homepage definition if the entry page times out.
        }
      }

      return parsed;
    },
    ["hebrew-wotd"],
    { revalidate: 86400 }
  );

  try {
    return await getCached(editionDate);
  } catch {
    return fallback;
  }
}
