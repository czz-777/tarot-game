import { writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = join(__dirname, '../frontend/public/cards');
mkdirSync(outDir, { recursive: true });

const cards = [
  { id: 0, zh: '愚者', en: 'The Fool' },
  { id: 1, zh: '魔术师', en: 'The Magician' },
  { id: 2, zh: '女祭司', en: 'High Priestess' },
  { id: 3, zh: '皇后', en: 'The Empress' },
  { id: 4, zh: '皇帝', en: 'The Emperor' },
  { id: 5, zh: '教皇', en: 'The Hierophant' },
  { id: 6, zh: '恋人', en: 'The Lovers' },
  { id: 7, zh: '战车', en: 'The Chariot' },
  { id: 8, zh: '力量', en: 'Strength' },
  { id: 9, zh: '隐士', en: 'The Hermit' },
  { id: 10, zh: '命运之轮', en: 'Wheel of Fortune' },
  { id: 11, zh: '正义', en: 'Justice' },
  { id: 12, zh: '倒吊人', en: 'Hanged Man' },
  { id: 13, zh: '死亡', en: 'Death' },
  { id: 14, zh: '节制', en: 'Temperance' },
  { id: 15, zh: '恶魔', en: 'The Devil' },
  { id: 16, zh: '塔', en: 'The Tower' },
  { id: 17, zh: '星星', en: 'The Star' },
  { id: 18, zh: '月亮', en: 'The Moon' },
  { id: 19, zh: '太阳', en: 'The Sun' },
  { id: 20, zh: '审判', en: 'Judgement' },
  { id: 21, zh: '世界', en: 'The World' },
];

function svg(card) {
  const num = String(card.id).padStart(2, '0');
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 480" width="300" height="480">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#f8f0dc"/>
      <stop offset="50%" style="stop-color:#ebe3cc"/>
      <stop offset="100%" style="stop-color:#dcc9a8"/>
    </linearGradient>
    <linearGradient id="gold" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#d4a84b"/>
      <stop offset="100%" style="stop-color:#8b6914"/>
    </linearGradient>
  </defs>
  <rect width="300" height="480" fill="url(#bg)" rx="12"/>
  <rect x="8" y="8" width="284" height="464" fill="none" stroke="url(#gold)" stroke-width="4" rx="8"/>
  <rect x="16" y="16" width="268" height="448" fill="none" stroke="#8b6914" stroke-width="1" rx="6" opacity="0.5"/>
  <text x="150" y="44" text-anchor="middle" font-family="Georgia,serif" font-size="14" fill="#8b6914" letter-spacing="3">MAJOR ARCANA</text>
  <text x="150" y="200" text-anchor="middle" font-family="Georgia,serif" font-size="72" fill="#b8860b" opacity="0.35">✦</text>
  <text x="150" y="240" text-anchor="middle" font-family="Georgia,serif" font-size="36" font-weight="bold" fill="#3d2914">${card.zh}</text>
  <text x="150" y="280" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-style="italic" fill="#5c4033">${card.en}</text>
  <text x="150" y="420" text-anchor="middle" font-family="Georgia,serif" font-size="28" fill="#8b6914">${num}</text>
  <path d="M40 360 Q150 340 260 360" fill="none" stroke="#b8860b" stroke-width="1" opacity="0.6"/>
  <path d="M60 100 Q150 80 240 100" fill="none" stroke="#b8860b" stroke-width="1" opacity="0.4"/>
</svg>`;
}

for (const card of cards) {
  writeFileSync(join(outDir, `${card.id}.svg`), svg(card));
  console.log(`wrote ${card.id}.svg`);
}

console.log(`Generated ${cards.length} card SVGs in ${outDir}`);
