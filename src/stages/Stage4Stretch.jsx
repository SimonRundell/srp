/**
 * @fileoverview Stage 4 - independent application of SRP using the
 * register_user function from the "Applied Practical Task" slide. Same
 * mechanic as Stage 2, but with no earlier scaffolding for this function.
 * @author Simon Rundell
 * @license CC BY-NC-SA 4.0
 */
import { useState } from 'react';
import ChipSortGame from '../components/ChipSortGame.jsx';
import CodeBlock from '../components/CodeBlock.jsx';
import UncleBob from '../components/UncleBob.jsx';
import { useSortGame } from '../hooks/useSortGame.js';
import { MESSY_REGISTER_CODE, REGISTER_BUCKETS, REGISTER_CHIPS } from '../data/lessonContent.js';

/**
 * @param {Object} props
 * @param {() => void} props.onNext
 * @param {(points: number) => void} props.onScore
 * @returns {JSX.Element}
 */
export default function Stage4Stretch({ onNext, onScore }) {
  const [mood, setMood] = useState('says');

  const game = useSortGame(REGISTER_CHIPS, REGISTER_BUCKETS, {
    onCorrect: () => {
      onScore(10);
      setMood('happy');
    },
    onWrong: () => setMood('sad'),
    onComplete: () => onScore(50),
  });

  return (
    <section className="stage">
      <UncleBob
        mood={mood}
        quote={
          game.isComplete
            ? 'You applied SRP on your own that time — no scaffolding needed!'
            : 'Your turn. No hints this time — work out where each line belongs.'
        }
      />

      <h2>Now refactor register_user on your own</h2>
      <CodeBlock code={MESSY_REGISTER_CODE} tone="messy" label="register_user()" />

      <ChipSortGame
        remaining={game.remaining}
        buckets={REGISTER_BUCKETS}
        placed={game.placed}
        selectedChipId={game.selectedChipId}
        flashBucketId={game.flashBucketId}
        flashKind={game.flashKind}
        wrongChipId={game.wrongChipId}
        onSelectChip={game.selectChip}
        onPlaceInBucket={game.placeInBucket}
      />

      {game.isComplete && (
        <button type="button" className="btn btn--primary" onClick={onNext}>
          Get certified →
        </button>
      )}
    </section>
  );
}
