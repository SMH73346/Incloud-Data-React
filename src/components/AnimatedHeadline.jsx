import { useEffect, useState } from 'react';

const TYPE_MS = 150; // per letter
const HOLD_MS = 2500; // fully typed word stays visible
const SELECT_MS = 500; // word is "selected" before being replaced

/**
 * Ark "animated-headline letters type": each word is typed letter by letter,
 * shown, highlighted as if selected, then replaced by the next word.
 */
export default function AnimatedHeadline({ words }) {
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(words[0].length);
  const [phase, setPhase] = useState('hold'); // typing | hold | selected

  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (words.length < 2) return undefined;
    let t;
    if (phase === 'hold') t = setTimeout(() => setPhase(reduce ? 'next' : 'selected'), HOLD_MS);
    else if (phase === 'selected' || phase === 'next')
      t = setTimeout(
        () => {
          setIndex((i) => (i + 1) % words.length);
          setCount(reduce ? Infinity : 0);
          setPhase(reduce ? 'hold' : 'typing');
        },
        phase === 'selected' ? SELECT_MS : 0,
      );
    else if (phase === 'typing') {
      if (count >= words[index].length) setPhase('hold');
      else t = setTimeout(() => setCount((c) => c + 1), TYPE_MS);
    }
    return () => clearTimeout(t);
  }, [phase, count, index, words]);

  const word = words[index];
  return (
    <span className="animated-headline-wrap" aria-live="off">
      <span className="sr-only">{words.join('. ')}</span>
      <b aria-hidden="true" className={`headline-word${phase === 'selected' ? ' selected' : ''}`}>
        {word.slice(0, Math.min(count, word.length))}
        <span className="headline-cursor" />
      </b>
    </span>
  );
}
