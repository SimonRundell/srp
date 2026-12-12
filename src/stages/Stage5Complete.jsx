/**
 * @fileoverview Stage 5 - completion screen with the closing exit-ticket
 * question from the final slide.
 * @author Simon Rundell
 * @license CC BY-NC-SA 4.0
 */
import { useEffect } from 'react';
import confetti from 'canvas-confetti';
import UncleBob from '../components/UncleBob.jsx';
import { EXIT_TICKET_QUESTION } from '../data/lessonContent.js';

/**
 * @param {Object} props
 * @param {number} props.score
 * @param {number} props.bestScore
 * @param {() => void} props.onRestart
 * @returns {JSX.Element}
 */
export default function Stage5Complete({ score, bestScore, onRestart }) {
  useEffect(() => {
    confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
  }, []);

  return (
    <section className="stage stage--complete">
      <UncleBob mood="happy" quote="SRP Certified! One job per function — that's clean code." />

      <h2>Think: {EXIT_TICKET_QUESTION}</h2>
      <p className="stage__callout">
        No right answer is graded here — talk it through with the person next to you, then jot your answer in your
        workbook.
      </p>

      <div className="score-summary">
        <p>
          Final score: <strong>{score}</strong>
        </p>
        <p>
          Best score: <strong>{bestScore}</strong>
        </p>
      </div>

      <button type="button" className="btn btn--primary" onClick={onRestart}>
        Play again
      </button>
    </section>
  );
}
