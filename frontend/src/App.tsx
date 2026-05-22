import { useCallback, useEffect, useRef, useState } from 'react';
import { Spread } from './components/Spread';
import { TarotCardView } from './components/TarotCardView';
import { useTarotDeck, validateInput } from './hooks/useTarotDeck';
import { interpretWithDelay } from './lib/localInterpret';
import type { AppStep, DrawnCard } from './types';
import './styles/global.css';

const DRAW_INTERVAL_MS = 1000;
const SHUFFLE_DURATION_MS = 2200;

export default function App() {
  const [step, setStep] = useState<AppStep>('input');
  const [question, setQuestion] = useState('');
  const [drawCount, setDrawCount] = useState(3);
  const [error, setError] = useState<string | null>(null);
  const [targetCount, setTargetCount] = useState(0);
  const [revealing, setRevealing] = useState<DrawnCard | null>(null);
  const [interpretation, setInterpretation] = useState('');
  const [interpretError, setInterpretError] = useState<string | null>(null);

  const { drawnCards, reset, beginSession, drawNext } = useTarotDeck();
  const sessionStarted = useRef(false);

  const handleStart = () => {
    const err = validateInput(question, drawCount);
    if (err) {
      setError(err);
      return;
    }
    setError(null);
    setInterpretation('');
    setInterpretError(null);
    setTargetCount(drawCount);
    reset();
    sessionStarted.current = false;
    setRevealing(null);
    setStep('shuffling');
  };

  useEffect(() => {
    if (step !== 'shuffling') return;

    const t = setTimeout(() => {
      beginSession(targetCount);
      sessionStarted.current = true;
      setStep('drawing');
      setRevealing(null);
    }, SHUFFLE_DURATION_MS);

    return () => clearTimeout(t);
  }, [step, targetCount, beginSession]);

  useEffect(() => {
    if (step !== 'drawing' || !sessionStarted.current) return;

    if (drawnCards.length >= targetCount) {
      const t = setTimeout(() => {
        setRevealing(null);
        setStep('spread');
      }, 800);
      return () => clearTimeout(t);
    }

    const delay = drawnCards.length === 0 ? 500 : DRAW_INTERVAL_MS;

    const t = setTimeout(() => {
      const drawn = drawNext();
      if (drawn) setRevealing(drawn);
    }, delay);

    return () => clearTimeout(t);
  }, [step, drawnCards.length, targetCount, drawNext]);

  const handleInterpret = async () => {
    setStep('interpreting');
    setInterpretError(null);
    setInterpretation('');

    try {
      const text = await interpretWithDelay(question, drawnCards);
      setInterpretation(text);
      setStep('result');
    } catch (e) {
      setInterpretError(e instanceof Error ? e.message : '解读生成失败');
      setStep('spread');
    }
  };

  const handleReset = useCallback(() => {
    reset();
    sessionStarted.current = false;
    setStep('input');
    setRevealing(null);
    setInterpretation('');
    setInterpretError(null);
    setError(null);
  }, [reset]);

  return (
    <div className="app">
      <header className="app-header">
        <h1>神秘塔罗</h1>
        <p className="subtitle">Mystic Tarot — 大阿尔克纳 · 内置解读，开箱即玩</p>
        <div className="ornament">
          <span>✦</span>
        </div>
      </header>

      {step === 'input' && (
        <div className="panel">
          <div className="form-group">
            <label htmlFor="question">你的问题</label>
            <textarea
              id="question"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="在心中默念你的问题，然后将其写下…"
              maxLength={500}
            />
          </div>
          <div className="form-group">
            <label htmlFor="count">抽牌张数（1–22）</label>
            <input
              id="count"
              type="number"
              min={1}
              max={22}
              value={drawCount}
              onChange={(e) => setDrawCount(Number(e.target.value))}
            />
          </div>
          {error && <p className="error-msg">{error}</p>}
          <p className="hint-local">无需 API Key，抽牌后由内置牌义为你解读。</p>
          <button type="button" className="btn" onClick={handleStart}>
            开始占卜
          </button>
        </div>
      )}

      {step === 'shuffling' && (
        <div className="shuffle-stage">
          <div className="shuffle-deck">
            <div className="shuffle-card" />
            <div className="shuffle-card" />
            <div className="shuffle-card" />
          </div>
          <p className="shuffle-text">洗牌中…</p>
        </div>
      )}

      {step === 'drawing' && (
        <div className="draw-stage">
          <p className="draw-hint">命运之牌正在显现…</p>
          <div className="draw-current">
            {revealing ? (
              <TarotCardView key={revealing.position} drawn={revealing} autoFlip />
            ) : (
              <TarotCardView faceDown />
            )}
          </div>
          <p className="draw-progress">
            第 {Math.min(drawnCards.length + 1, targetCount)} / {targetCount} 张
          </p>
        </div>
      )}

      {(step === 'spread' || step === 'interpreting' || step === 'result') && (
        <>
          <Spread cards={drawnCards} />
          <div className="spread-actions">
            {step === 'spread' && (
              <button
                type="button"
                className="btn"
                onClick={handleInterpret}
                disabled={drawnCards.length === 0}
              >
                请求神谕
              </button>
            )}
            {interpretError && <p className="error-msg">{interpretError}</p>}
            {step === 'interpreting' && (
              <div className="interpretation-box interpretation-loading">
                <div className="crystal-ball" />
                <p>神谕降临中…</p>
              </div>
            )}
            {step === 'result' && interpretation && (
              <div className="interpretation-box">
                <h3>— 神谕 —</h3>
                <p className="interpretation-text">{interpretation}</p>
              </div>
            )}
            <button type="button" className="btn btn-secondary" onClick={handleReset}>
              再来一次
            </button>
          </div>
        </>
      )}

      <footer className="footer-credits">
        复古塔罗牌阵 · 仅供娱乐与自我反思
      </footer>
    </div>
  );
}
