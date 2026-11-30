import { describe, expect, it } from "vitest";
import {
  parseMerriamWebsterWotd,
  parseMilonOnlineEntryDescription,
  parseMilonOnlineWotd,
} from "@/lib/wordOfTheDay";

describe("Merriam-Webster Word of the Day RSS parser", () => {
  it("parses word, pronunciation, part of speech, definition, example, and URL", () => {
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
      <rss><channel><item>
        <title><![CDATA[googol]]></title>
        <link><![CDATA[https://www.merriam-webster.com/word-of-the-day/googol-2026-11-30]]></link>
        <description><![CDATA[
          <p><strong>googol</strong> &#149; \\GOO-gul\\&nbsp; &#149; <em>noun</em><br />
          <p><em>Googol</em> refers to the figure 1 followed by 100 zeros equal to 10<sup>100</sup>.</p>
          <p>// Scientists estimated the universe could last a <em>googol</em> years.</p>
          </p>
        ]]></description>
      </item></channel></rss>`;

    const parsed = parseMerriamWebsterWotd(xml);
    expect(parsed).not.toBeNull();
    expect(parsed?.word).toBe("googol");
    expect(parsed?.pronunciation).toBe("\\GOO-gul\\");
    expect(parsed?.partOfSpeech).toBe("noun");
    expect(parsed?.definition).toContain("figure 1 followed by 100 zeros");
    expect(parsed?.example).toContain("Scientists estimated the universe");
    expect(parsed?.url).toBe("https://www.merriam-webster.com/word-of-the-day/googol-2026-11-30");
  });
});

describe("MilonOnline Hebrew Word of the Day scraper", () => {
  it("parses word, URL, definition, and grammar from article.wod", () => {
    const html = `
      <div class="feature-row">
        <article class="wod">
          <div class="kicker">✦ מילת היום — <b>30/11/2026</b></div>
          <div class="hw">
            <h2 class="serif"><a class="wotd-word-link" href="/%D7%99%D7%A8%D7%9B%D7%94" title="לערך המלא">יַרְכָה</a></h2>
          </div>
          <p class="body">1. חֵלק אחורי (ההפך: קַדְמָה): יַרכַת המִגרָש…</p>
          <p class="wotd-gram">[ש&quot;ע; נ&#039;; יַרכַת-]</p>
        </article>
      </div>`;

    const parsed = parseMilonOnlineWotd(html);
    expect(parsed).not.toBeNull();
    expect(parsed?.word).toBe("יַרְכָה");
    expect(parsed?.url).toBe("https://www.milononline.net/%D7%99%D7%A8%D7%9B%D7%94");
    expect(parsed?.definition).toContain("חֵלק אחורי");
    expect(parsed?.grammar).toBe('ש"ע; נ\'; יַרכַת-');
  });

  it("extracts untruncated meta description from entry page", () => {
    const entryHtml = `
      <html><head>
        <meta name="description" content="ירכה: חֵלק אחורי (ההפך: קַדְמָה): יַרכַת המִגרָש (בּספּורט), יַרכת הבּימה (בּתֵאַטרון) | מילון אבניאון."/>
      </head></html>`;

    const desc = parseMilonOnlineEntryDescription(entryHtml);
    expect(desc).toBe("חֵלק אחורי (ההפך: קַדְמָה): יַרכַת המִגרָש (בּספּורט), יַרכת הבּימה (בּתֵאַטרון)");
  });
});
