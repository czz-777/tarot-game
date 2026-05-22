import { useState, useEffect } from 'react';
import type { DrawnCard } from '../types';

interface Props {
  drawn?: DrawnCard;
  faceDown?: boolean;
  autoFlip?: boolean;
  onFlipped?: () => void;
  size?: 'normal' | 'small';
}

export function TarotCardView({
  drawn,
  faceDown = false,
  autoFlip = false,
  onFlipped,
  size = 'normal',
}: Props) {
  const [flipped, setFlipped] = useState(!faceDown && !autoFlip);

  useEffect(() => {
    if (faceDown) {
      setFlipped(false);
      return;
    }
    if (autoFlip) {
      const t = setTimeout(() => {
        setFlipped(true);
        onFlipped?.();
      }, 400);
      return () => clearTimeout(t);
    }
    setFlipped(true);
  }, [faceDown, autoFlip, onFlipped]);

  const handleClick = () => {
    if (faceDown && !flipped) {
      setFlipped(true);
      onFlipped?.();
    }
  };

  const wrapClass = size === 'small' ? 'tarot-card-wrap tarot-card-wrap--small' : 'tarot-card-wrap';

  return (
    <div className={wrapClass}>
      <div
        className={`tarot-card ${flipped ? 'flipped' : ''}`}
        onClick={handleClick}
        role={faceDown ? 'button' : undefined}
        tabIndex={faceDown ? 0 : undefined}
        onKeyDown={(e) => e.key === 'Enter' && handleClick()}
      >
        <div className="tarot-card-face tarot-card-back" />
        <div
          className={`tarot-card-face tarot-card-front ${drawn?.reversed ? 'reversed' : ''}`}
        >
          {drawn ? (
            <img
              src={`/cards/${drawn.card.id}.svg`}
              alt={drawn.card.nameZh}
              onError={(e) => {
                const target = e.currentTarget;
                target.style.display = 'none';
                const parent = target.parentElement;
                if (parent && !parent.querySelector('.tarot-card-placeholder')) {
                  const ph = document.createElement('div');
                  ph.className = 'tarot-card-placeholder';
                  ph.textContent = drawn.card.nameZh;
                  parent.appendChild(ph);
                }
              }}
            />
          ) : null}
        </div>
      </div>
      {drawn && flipped && (
        <div className="tarot-card-label">
          {drawn.card.nameZh}
          <span className="reversed-tag">
            {drawn.reversed ? '逆位' : '正位'}
          </span>
        </div>
      )}
    </div>
  );
}
