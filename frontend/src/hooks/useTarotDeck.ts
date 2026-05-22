import { useCallback, useRef, useState } from 'react';
import cardsData from '../data/cards.json';
import type { DrawnCard, TarotCard } from '../types';

const DECK = cardsData as TarotCard[];
const DECK_SIZE = DECK.length;

function shuffle<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function useTarotDeck() {
  const [drawnCards, setDrawnCards] = useState<DrawnCard[]>([]);
  const deckRef = useRef<TarotCard[]>([]);
  const indexRef = useRef(0);

  const reset = useCallback(() => {
    deckRef.current = [];
    indexRef.current = 0;
    setDrawnCards([]);
  }, []);

  const beginSession = useCallback((count: number) => {
    deckRef.current = shuffle(DECK);
    indexRef.current = 0;
    setDrawnCards([]);
    return Math.min(count, DECK_SIZE);
  }, []);

  const drawNext = useCallback((): DrawnCard | null => {
    if (indexRef.current >= deckRef.current.length) return null;

    const card = deckRef.current[indexRef.current];
    indexRef.current += 1;
    const reversed = Math.random() < 0.5;
    const drawn: DrawnCard = {
      card,
      reversed,
      position: indexRef.current,
    };

    setDrawnCards((prev) => [...prev, drawn]);
    return drawn;
  }, []);

  return {
    deckSize: DECK_SIZE,
    drawnCards,
    reset,
    beginSession,
    drawNext,
  };
}

export function validateInput(question: string, count: number): string | null {
  const trimmed = question.trim();
  if (!trimmed) return '请输入你想占卜的问题';
  if (trimmed.length > 500) return '问题请控制在 500 字以内';
  if (!Number.isInteger(count) || count < 1) return '抽牌张数至少为 1';
  if (count > DECK_SIZE) return `最多只能抽 ${DECK_SIZE} 张牌`;
  return null;
}
