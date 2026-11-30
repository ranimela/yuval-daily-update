import { BookOpenIcon } from "@/components/SectionIcons";
import type { WordOfTheDay } from "@/lib/wordOfTheDay";

export const WordOfTheDaySection = ({ word }: { word: WordOfTheDay }) => {
  return (
    <section
      id="wotd"
      dir="ltr"
      aria-labelledby="wotd-heading"
      className="cartoon-card scroll-mt-4"
    >
      <div className="bg-halftone flex flex-wrap items-center justify-between gap-2 border-b-4 border-ink bg-dose-yellow p-3">
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full border-[3px] border-ink bg-white">
            <BookOpenIcon size={20} />
          </span>
          <h2
            id="wotd-heading"
            className="m-0 font-headline text-[25px] font-normal uppercase leading-none tracking-[1px] text-ink"
          >
            WORD OF THE DAY
          </h2>
        </div>
        <span className="inline-flex items-center rounded-full bg-ink px-3 py-0.5 text-[14px] font-extrabold uppercase text-dose-yellow">
          {word.partOfSpeech ?? "ENGLISH"}
        </span>
      </div>

      <div className="flex flex-col gap-3 p-4">
        <div className="flex flex-wrap items-baseline gap-2.5">
          <h3 className="m-0 font-headline text-[44px] font-normal leading-none text-ink">
            {word.word}
          </h3>
          {word.pronunciation ? (
            <span className="inline-flex rounded-full border-2 border-ink bg-dose-cream px-2.5 py-0.5 text-xs font-extrabold text-ink">
              {word.pronunciation}
            </span>
          ) : null}
        </div>

        <p className="m-0 text-[18px] font-semibold leading-[1.45] text-ink">{word.definition}</p>

        {word.example ? (
          <div className="cartoon-inner bg-dose-yellow/60 p-3">
            <span className="mb-1.5 inline-block rounded-full bg-ink px-3 py-0 text-[13px] font-extrabold uppercase tracking-[1px] text-dose-yellow">
              Example
            </span>
            <p className="m-0 text-[16px] font-bold leading-snug text-ink">{word.example}</p>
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
              See on Merriam-Webster →
            </a>
          ) : null}
          <p className="m-0 text-[13px] font-semibold text-ink/80">
            Source: Merriam-Webster Word of the Day.
          </p>
        </div>
      </div>
    </section>
  );
};
