import { sanitizeHttpUrl, sanitizePlainText } from "@/lib/sanitize";

export interface WordOfTheDay {
  word: string;
  pronunciation: string | null;
  partOfSpeech: string | null;
  definition: string;
  example: string | null;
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
 * Fetch today's Word of the Day from Merriam-Webster RSS with a curated fallback.
 */
export async function fetchDailyWordOfTheDay(): Promise<WordOfTheDay> {
  const fallback: WordOfTheDay = {
    word: "ephemeral",
    pronunciation: "\\ih-FEM-er-ul\\",
    partOfSpeech: "adjective",
    definition: "Lasting a very short time.",
    example: "The morning rainbow was ephemeral, fading within minutes.",
    url: "https://www.merriam-webster.com/dictionary/ephemeral",
  };

  try {
    const res = await fetch("https://www.merriam-webster.com/wotd/feed/rss2", {
      headers: {
        Accept: "application/rss+xml, application/xml, text/xml",
        "User-Agent": "YuvalDailyUpdate/1.0 (https://yuval.melameds.net)",
      },
      signal: AbortSignal.timeout(4500),
      next: { revalidate: 3600 },
    });
    if (!res.ok) {
      return fallback;
    }
    const xml = await res.text();
    return parseMerriamWebsterWotd(xml) ?? fallback;
  } catch {
    return fallback;
  }
}
