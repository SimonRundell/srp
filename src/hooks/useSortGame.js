/**
 * @fileoverview Generic "sort chips into buckets" game state. Used by both
 * the scaffolded process_order exercise and the unscaffolded register_user
 * stretch exercise, so the two stages share one interaction model.
 * @author Simon Rundell
 * @license CC BY-NC-SA 4.0
 */
import { useCallback, useEffect, useState } from 'react';

/**
 * @param {import('../data/lessonContent.js').CodeChip[]} chips
 * @param {import('../data/lessonContent.js').Bucket[]} buckets
 * @param {{ onComplete?: () => void, onCorrect?: () => void, onWrong?: () => void }} [callbacks]
 */
export function useSortGame(chips, buckets, callbacks = {}) {
  const { onComplete, onCorrect, onWrong } = callbacks;

  const [remaining, setRemaining] = useState(chips);
  const [placed, setPlaced] = useState(() => Object.fromEntries(buckets.map((b) => [b.id, []])));
  const [selectedChipId, setSelectedChipId] = useState(null);
  const [flashBucketId, setFlashBucketId] = useState(null);
  const [flashKind, setFlashKind] = useState(null);
  const [wrongChipId, setWrongChipId] = useState(null);

  const isComplete = remaining.length === 0;

  /** Selects (or deselects) a chip in the "still to sort" tray. */
  const selectChip = useCallback((chipId) => {
    setSelectedChipId((current) => (current === chipId ? null : chipId));
  }, []);

  /** Attempts to place the currently selected chip into a bucket. */
  const placeInBucket = useCallback(
    (bucketId) => {
      if (!selectedChipId) return;
      const chip = remaining.find((c) => c.id === selectedChipId);
      if (!chip) return;

      if (chip.bucket === bucketId) {
        setRemaining((prev) => prev.filter((c) => c.id !== chip.id));
        setPlaced((prev) => ({ ...prev, [bucketId]: [...prev[bucketId], chip] }));
        setSelectedChipId(null);
        setFlashBucketId(bucketId);
        setFlashKind('correct');
        onCorrect?.();
        setTimeout(() => setFlashBucketId(null), 700);
      } else {
        setWrongChipId(chip.id);
        setFlashBucketId(bucketId);
        setFlashKind('incorrect');
        onWrong?.();
        setTimeout(() => {
          setFlashBucketId(null);
          setWrongChipId(null);
        }, 700);
      }
    },
    [selectedChipId, remaining, onCorrect, onWrong],
  );

  const reset = useCallback(() => {
    setRemaining(chips);
    setPlaced(Object.fromEntries(buckets.map((b) => [b.id, []])));
    setSelectedChipId(null);
    setFlashBucketId(null);
    setFlashKind(null);
    setWrongChipId(null);
  }, [chips, buckets]);

  useEffect(() => {
    if (isComplete) onComplete?.();
    // Only re-running when completion flips to true, not on every render -
    // onComplete must fire exactly once per full sort.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isComplete]);

  return {
    remaining,
    placed,
    selectedChipId,
    flashBucketId,
    flashKind,
    wrongChipId,
    isComplete,
    selectChip,
    placeInBucket,
    reset,
  };
}
