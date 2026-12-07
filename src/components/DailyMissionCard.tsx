import {
  BookOpenIcon,
  HourglassIcon,
  LightbulbIcon,
  NewspaperIcon,
  SpeechBubbleIcon,
} from "@/components/SectionIcons";
import { getDailyMissionPalette } from "@/lib/missionPalettes";

interface DailyMissionCardProps {
  editionDate: string;
  weekdayLabel: string;
  monthDayLabel: string;
}

type QuestId = "history" | "news" | "term" | "think";

const QUESTS: Array<{
  id: QuestId;
  label: string;
  href: string;
  icon: React.ReactNode;
}> = [
  {
    id: "history",
    label: "History",
    href: "#history",
    icon: <HourglassIcon size={16} />,
  },
  {
    id: "news",
    label: "News",
    href: "#news",
    icon: <NewspaperIcon size={16} />,
  },
  {
    id: "term",
    label: "Term of the day",
    href: "#term",
    icon: <LightbulbIcon size={16} />,
  },
  {
    id: "think",
    label: "Think about it",
    href: "#think",
    icon: <SpeechBubbleIcon size={16} />,
  },
];

export const DailyMissionCard = ({
  editionDate,
  weekdayLabel,
  monthDayLabel,
}: DailyMissionCardProps) => {
  const palette = getDailyMissionPalette(editionDate);

  return (
    <section
      style={{
        backgroundColor: palette.cardBg,
        boxShadow: `6px 6px 0 ${palette.cardShadow}`,
      }}
      className="cartoon-mission-card bg-mission-grid relative flex flex-col gap-3 px-4 pb-4 pt-[18px] text-white"
    >
      {/* Decorative Sparkles */}
      <svg
        width="70"
        height="70"
        viewBox="0 0 70 70"
        className="pointer-events-none absolute right-3 top-[62px]"
        aria-hidden="true"
      >
        <path
          d="M35 4L41 29L66 35L41 41L35 66L29 41L4 35L29 29Z"
          fill={palette.accentColor}
          fillOpacity={0.85}
        />
        <path
          d="M14 2L16 10L24 12L16 14L14 22L12 14L4 12L12 10Z"
          fill="#ffffff"
          fillOpacity={0.9}
          transform="translate(0 -2)"
        />
        <path
          d="M58 50L60 56L66 58L60 60L58 66L56 60L50 58L56 56Z"
          fill={palette.tileColors.term}
          fillOpacity={0.9}
        />
      </svg>

      {/* Top row */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
        <span
          style={{ backgroundColor: palette.accentColor }}
          className="inline-flex items-center rounded-full px-3 py-0.5 text-[13px] font-extrabold uppercase tracking-[2px] text-ink"
        >
          DAILY MISSION
        </span>
      </div>

      {/* Date block */}
      <div className="relative z-10">
        <p
          style={{ color: palette.accentColor }}
          className="m-0 font-headline text-[22px] font-normal uppercase leading-none tracking-[3px]"
        >
          {weekdayLabel}
        </p>
        <h1
          style={{
            color: palette.dateColor,
            textShadow: `4px 4px 0 ${palette.dateShadow}`,
          }}
          className="m-0 mt-1 font-headline text-[84px] font-normal uppercase leading-[0.95]"
        >
          {monthDayLabel}
        </h1>
      </div>

      {/* Greeting */}
      <p className="relative z-10 m-0 text-[17px] font-extrabold leading-[1.35] text-white">
        Good morning, Yuval! Jump straight into today&apos;s dose:
      </p>

      {/* Compact quick-jump tiles */}
      <div className="relative z-10 grid grid-cols-2 gap-2">
        {QUESTS.map((quest) => (
          <a
            key={quest.id}
            href={quest.href}
            style={{ backgroundColor: palette.tileColors[quest.id] }}
            className="flex min-h-[44px] items-center justify-between gap-1.5 rounded-[12px] border-[3px] border-ink px-2.5 py-2 text-ink no-underline shadow-[2px_2px_0_#ffffff] transition-transform duration-150 ease-out hover:-translate-y-0.5 active:translate-x-[1px] active:translate-y-[1px]"
          >
            <span className="flex min-w-0 items-center gap-1.5">
              <span className="shrink-0" aria-hidden="true">
                {quest.icon}
              </span>
              <span className="truncate text-[13px] font-extrabold leading-tight">
                {quest.label}
              </span>
            </span>
            <span className="shrink-0 text-[13px] font-extrabold" aria-hidden="true">
              ↓
            </span>
          </a>
        ))}
      </div>

      {/* Word of the Day quick-jumps */}
      <div className="relative z-10 grid grid-cols-2 gap-2">
        <a
          href="#wotd"
          className="flex min-h-[44px] items-center justify-between gap-1.5 rounded-[12px] border-[3px] border-ink bg-white px-2.5 py-2 text-[13px] font-extrabold text-ink no-underline shadow-[2px_2px_0_#ffd23f] transition-transform duration-150 ease-out hover:-translate-y-0.5 active:translate-x-[1px] active:translate-y-[1px]"
        >
          <span className="flex min-w-0 items-center gap-1.5">
            <span className="shrink-0" aria-hidden="true">
              <BookOpenIcon size={16} />
            </span>
            <span className="truncate">English Word</span>
          </span>
          <span className="shrink-0" aria-hidden="true">
            ↓
          </span>
        </a>
        <a
          href="#wotd-he"
          dir="rtl"
          className="flex min-h-[44px] items-center justify-between gap-1.5 rounded-[12px] border-[3px] border-ink bg-white px-2.5 py-2 font-hebrew text-[13px] font-extrabold text-ink no-underline shadow-[2px_2px_0_#ffd23f] transition-transform duration-150 ease-out hover:-translate-y-0.5 active:translate-x-[1px] active:translate-y-[1px]"
        >
          <span className="flex min-w-0 items-center gap-1.5">
            <span className="shrink-0 font-black" aria-hidden="true">
              א
            </span>
            <span className="truncate">מילת היום</span>
          </span>
          <span className="shrink-0" aria-hidden="true">
            ↓
          </span>
        </a>
      </div>
    </section>
  );
};
