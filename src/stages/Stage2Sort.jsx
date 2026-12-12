/**
 * @fileoverview Stage 2 - sort process_order's lines into the four
 * functions it should become.
 * @author Simon Rundell
 * @license CC BY-NC-SA 4.0
 */
import { useState } from 'react';
import ChipSortGame from '../components/ChipSortGame.jsx';
import UncleBob from '../components/UncleBob.jsx';
import { useSortGame } from '../hooks/useSortGame.js';
import { ORDER_BUCKETS, ORDER_CHIPS } from '../data/lessonContent.js';

/**
 * @param {Object} props
 * @param {() => void} props.onNext
 * @param {(points: number) => void} props.onScore
 * @returns {JSX.Element}
 */
export default function Stage2Sort({ onNext, onScore }) {
  const [mood, setMood] = useState('says');

  const game = useSortGame(ORDER_CHIPS, ORDER_BUCKETS, {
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
            ? 'Nice job — you’ve just performed SRP refactoring!'
            : 'Pick a line below, then click the function it belongs in.'
        }
      />

      <h2>Sort each line into the function it belongs to</h2>

      <ChipSortGame
        remaining={game.remaining}
        buckets={ORDER_BUCKETS}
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
          See the refactor →
        </button>
      )}
    </section>
  );
}
