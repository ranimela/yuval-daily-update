import { describe, expect, it } from "vitest";
import { parseMerriamWebsterWotd } from "@/lib/wordOfTheDay";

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
