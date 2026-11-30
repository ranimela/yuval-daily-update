import palettesData from "@/data/mission-palettes.json";
import { getDayIndex } from "@/lib/dailyCurated";

export interface MissionPalette {
  name: string;
  cardBg: string;
  cardShadow: string;
  dateColor: string;
  dateShadow: string;
  accentColor: string;
  tileColors: {
    history: string;
    news: string;
    term: string;
    think: string;
  };
}

const PALETTES = palettesData as MissionPalette[];

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Pick a deterministic, pseudo-randomly shuffled palette for `editionDate` without repeats within each cycle.
 */
export function getDailyMissionPalette(editionDate: string): MissionPalette {
  const n = PALETTES.length;
  const dayIdx = getDayIndex(editionDate);
  const cycle = Math.floor(dayIdx / n);
  const posInCycle = ((dayIdx % n) + n) % n;

  const order = Array.from({ length: n }, (_, i) => i);
  const rand = mulberry32(cycle * 2654435761 + 1337);
  for (let i = n - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    const tmp = order[i];
    order[i] = order[j];
    order[j] = tmp;
  }

  return PALETTES[order[posInCycle]];
}
