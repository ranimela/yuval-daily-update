import { LightbulbIcon } from "@/components/SectionIcons";
import type { DailyTerm } from "@/lib/dailyCurated";

interface TermSectionProps {
  term: DailyTerm;
}

export const TermSection = ({ term }: TermSectionProps) => {
  return (
    <section
      id="term"
      dir="ltr"
      aria-labelledby="term-heading"
      className="cartoon-card scroll-mt-4"
    >
      <div className="bg-halftone flex flex-wrap items-center justify-between gap-2 border-b-4 border-ink bg-dose-purple p-3">
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full border-[3px] border-ink bg-white">
            <LightbulbIcon size={20} />
          </span>
          <h2
            id="term-heading"
            className="m-0 font-headline text-[24px] font-normal uppercase leading-none tracking-[1px] text-ink"
          >
            TERM OF THE DAY
          </h2>
        </div>
        <span className="inline-flex items-center rounded-full bg-ink px-3 py-0.5 text-[14px] font-extrabold uppercase text-white">
          {term.category}
        </span>
      </div>

      <div className="flex flex-col gap-3.5 p-4">
        <div className="cartoon-sticker -rotate-[1.5deg] self-start bg-dose-purple px-[18px] py-1">
          <h3 className="m-0 font-headline text-[48px] font-normal leading-[1.1] text-ink">
            {term.term}
          </h3>
        </div>

        <p className="m-0 text-[17px] font-semibold leading-[1.45] text-ink">{term.definition}</p>

        <div className="rounded-[10px] border-l-[5px] border-dose-yellow bg-[#fff3cc] px-3.5 py-3">
          <p className="m-0 mb-1 text-[14px] font-extrabold uppercase tracking-[1px] text-[#6b4e00]">
            Real-world example
          </p>
          <p className="m-0 text-[17px] font-bold leading-[1.45] text-ink">{term.example}</p>
        </div>

        <p className="m-0 text-[17px] font-semibold leading-[1.45] text-ink">
          <strong className="font-extrabold">Why it matters:</strong> {term.whyItMatters}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <a
            href={term.detailUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center rounded-full border-[3px] border-ink bg-ink px-4 py-2 text-sm font-extrabold text-dose-yellow no-underline shadow-[3px_3px_0_#b79cf2] transition-transform duration-150 ease-out hover:-translate-y-0.5 active:translate-x-[1px] active:translate-y-[1px]"
          >
            Explore on Wikipedia →
          </a>
          <p className="m-0 text-[14px] font-semibold text-ink/80">
            The term rotates between Math, Statistics and Technology.
          </p>
        </div>
      </div>
    </section>
  );
};
