import meaningsData from '../data/cardMeanings.json';
import type { DrawnCard } from '../types';

type Meanings = Record<string, { upright: string; reversed: string }>;
const MEANINGS = meaningsData as Meanings;

const OPENINGS = [
  '关于你所问之事，牌阵在米色月光下缓缓展开，如下是命运给予的絮语。',
  '你心中的疑问已被星辰听见，牌面依次显现，为你拼凑出当下的启示。',
  '在静默的占卜室里，这些牌以它们的古老语言，回应你此刻的困惑与期盼。',
];

const POSITION_LABELS: Record<number, string[]> = {
  1: [''],
  2: ['第一张牌揭示起因，', '第二张牌指向发展，'],
  3: ['首牌所示为根基，', '中位之牌映照当下，', '末牌则暗示走向，'],
};

const SYNTHESIS_UP = [
  '综观牌阵，能量由内敛而外放，宜把握当下可见的机缘，同时保留对变数的觉察。',
  '多张牌彼此呼应，形成一条从觉察到行动的路径——信任过程，比急于定论更为重要。',
  '牌与牌之间并无冲突，而是在提醒你：答案早已蕴藏于你的选择之中，只需更诚实地面对内心。',
];

const SYNTHESIS_MIXED = [
  '牌阵中正逆交织，象征内在仍有未调和的张力；先安顿情绪，再作重大决定，会更为稳妥。',
  '光明与阴影并存于阵中，这并非凶兆，而是邀请你整合对立面，在矛盾里找到第三条路。',
  '整体氛围起伏有致，短期或有波折，长远却指向成长；以耐心与自省陪伴自己即可。',
];

const CLOSING =
  '以上解读基于传统塔罗象征，仅供娱乐与自我反思，请理性看待，真正的抉择权始终在你手中。';

function hashPick<T>(seed: string, items: T[]): T {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) | 0;
  return items[Math.abs(h) % items.length];
}

function trimToRange(text: string, min = 200, max = 500): string {
  if (text.length <= max) {
    if (text.length >= min) return text;
    const pad = '愿你在静夜里听见自己的声音，把牌面的提醒化作温柔的自省。';
    return (text + pad).slice(0, max);
  }
  const cut = text.slice(0, max);
  const lastPeriod = Math.max(
    cut.lastIndexOf('。'),
    cut.lastIndexOf('，'),
    cut.lastIndexOf('；'),
  );
  if (lastPeriod > min) return cut.slice(0, lastPeriod + 1) + CLOSING;
  return cut.slice(0, max - 3) + '…' + CLOSING;
}

export function generateLocalInterpretation(
  question: string,
  drawnCards: DrawnCard[],
): string {
  const q = question.trim();
  const opening = hashPick(q, OPENINGS);
  const labels =
    POSITION_LABELS[Math.min(drawnCards.length, 3)] ??
    drawnCards.map((_, i) => `第${i + 1}张牌：`);

  const parts: string[] = [`${opening}你问：「${q}」。\n\n`];

  let reversedCount = 0;

  drawnCards.forEach((drawn, i) => {
    if (drawn.reversed) reversedCount++;
    const key = String(drawn.card.id);
    const entry = MEANINGS[key];
    const meaning = entry
      ? drawn.reversed
        ? entry.reversed
        : entry.upright
      : `${drawn.card.nameZh}在此显现，请结合你的直觉体会其讯息。`;

    const label =
      drawnCards.length <= 3
        ? labels[i] ?? ''
        : `第${i + 1}张「${drawn.card.nameZh}」（${drawn.reversed ? '逆位' : '正位'}）：`;

    const posTag =
      drawnCards.length > 3
        ? ''
        : `${drawn.card.nameZh}${drawn.reversed ? '逆位' : '正位'}`;

    if (drawnCards.length <= 3 && posTag) {
      parts.push(`${label}${posTag}——${meaning}\n\n`);
    } else {
      parts.push(`${label}${meaning}\n\n`);
    }
  });

  const synthesis =
    reversedCount > drawnCards.length / 2
      ? hashPick(q + 'rev', SYNTHESIS_MIXED)
      : hashPick(q + 'up', SYNTHESIS_UP);

  parts.push(synthesis + CLOSING);

  return trimToRange(parts.join('').replace(/\n{3,}/g, '\n\n'));
}

/** 模拟短暂「占卜」延迟，让体验更自然 */
export function interpretWithDelay(
  question: string,
  drawnCards: DrawnCard[],
  ms = 1400,
): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(generateLocalInterpretation(question, drawnCards));
    }, ms);
  });
}
