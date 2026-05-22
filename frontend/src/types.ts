export interface TarotCard {
  id: number;
  number: number;
  nameEn: string;
  nameZh: string;
}

export interface DrawnCard {
  card: TarotCard;
  reversed: boolean;
  position: number;
}

export type AppStep = 'input' | 'shuffling' | 'drawing' | 'spread' | 'interpreting' | 'result';
