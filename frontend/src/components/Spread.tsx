import type { DrawnCard } from '../types';
import { TarotCardView } from './TarotCardView';

interface Props {
  cards: DrawnCard[];
}

export function Spread({ cards }: Props) {
  return (
    <div className="spread">
      <div className="ornament">
        <span>牌阵</span>
      </div>
      <div className="spread-cards">
        {cards.map((drawn) => (
          <TarotCardView key={`${drawn.card.id}-${drawn.position}`} drawn={drawn} />
        ))}
      </div>
    </div>
  );
}
