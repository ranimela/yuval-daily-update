import { BookOpenIcon } from "@/components/SectionIcons";
import type { HebrewWordOfTheDay } from "@/lib/wordOfTheDay";

export const HebrewWordOfTheDaySection = ({ word }: { word: HebrewWordOfTheDay }) => {
  return (
    <section
      id="wotd-he"
      dir="rtl"
      aria-labelledby="wotd-he-heading"
      className="cartoon-card scroll-mt-4"
    >
      <div className="bg-halftone flex flex-wrap items-center justify-between gap-2 border-b-4 border-ink bg-dose-teal p-3">
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full border-[3px] border-ink bg-white">
            <BookOpenIcon size={20} />
          </span>
          <h2
            id="wotd-he-heading"
            className="m-0 font-hebrew text-[24px] font-black leading-none text-ink"
          >
            מילת היום
          </h2>
        </div>
        <span className="inline-flex items-center rounded-full bg-ink px-3 py-0.5 font-hebrew text-[14px] font-extrabold text-dose-teal">
          עברית
        </span>
      </div>

      <div className="flex flex-col gap-3 p-4 font-hebrew">
        <h3 className="m-0 font-hebrew text-[42px] font-black leading-none text-ink">
          {word.word}
        </h3>

        <p className="m-0 text-[18px] font-semibold leading-[1.5] text-ink">{word.definition}</p>

        {word.grammar ? (
          <div className="cartoon-inner bg-dose-bubble-teal p-3">
            <span className="mb-1.5 inline-block rounded-full bg-ink px-3 py-0 text-[13px] font-extrabold text-dose-teal">
              דקדוק ונטייה
            </span>
            <p className="m-0 text-[15px] font-bold leading-snug text-ink">{word.grammar}</p>
          </div>
        ) : null}

        <div className="flex flex-wrap items-center justify-between gap-2">
          {word.url ? (
            <a
              href={word.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center text-sm font-extrabold text-ink underline decoration-2 underline-offset-4 hover:text-[#333]"
            >
              לערך המלא במילון אבניאון ←
            </a>
          ) : null}
          <p className="m-0 text-[13px] font-semibold text-ink/80">
            מקור: מילון אבניאון (milononline.net).
          </p>
        </div>
      </div>
    </section>
  );
};
