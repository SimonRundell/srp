/**
 * @fileoverview Presentational "sort the responsibility into its function"
 * game. Interaction is click-to-select then click-to-place rather than
 * native drag-and-drop, so it works reliably with a trackpad, a touchscreen
 * or a keyboard alone.
 * @author Simon Rundell
 * @license CC BY-NC-SA 4.0
 */

/**
 * @param {Object} props
 * @param {import('../data/lessonContent.js').CodeChip[]} props.remaining
 * @param {import('../data/lessonContent.js').Bucket[]} props.buckets
 * @param {Record<string, import('../data/lessonContent.js').CodeChip[]>} props.placed
 * @param {string | null} props.selectedChipId
 * @param {string | null} props.flashBucketId
 * @param {'correct' | 'incorrect' | null} props.flashKind
 * @param {string | null} props.wrongChipId
 * @param {(chipId: string) => void} props.onSelectChip
 * @param {(bucketId: string) => void} props.onPlaceInBucket
 * @returns {JSX.Element}
 */
export default function ChipSortGame({
  remaining,
  buckets,
  placed,
  selectedChipId,
  flashBucketId,
  flashKind,
  wrongChipId,
  onSelectChip,
  onPlaceInBucket,
}) {
  return (
    <div className="sort-game">
      <div className="sort-game__tray" role="list" aria-label="Lines still to sort">
        {remaining.length === 0 && <p className="sort-game__tray-empty">All lines sorted — nice work.</p>}
        {remaining.map((chip) => (
          <button
            key={chip.id}
            type="button"
            role="listitem"
            className={[
              'chip',
              selectedChipId === chip.id && 'chip--selected',
              wrongChipId === chip.id && 'chip--wrong',
            ]
              .filter(Boolean)
              .join(' ')}
            aria-pressed={selectedChipId === chip.id}
            onClick={() => onSelectChip(chip.id)}
          >
            <span className="chip__label">{chip.label}</span>
            <code className="chip__code">{chip.text}</code>
          </button>
        ))}
      </div>

      <div className="sort-game__buckets">
        {buckets.map((bucket) => (
          <div key={bucket.id} className="bucket">
            <button
              type="button"
              className={[
                'bucket__dropzone',
                flashBucketId === bucket.id && flashKind === 'correct' && 'bucket__dropzone--correct',
                flashBucketId === bucket.id && flashKind === 'incorrect' && 'bucket__dropzone--incorrect',
                selectedChipId && 'bucket__dropzone--active',
              ]
                .filter(Boolean)
                .join(' ')}
              disabled={!selectedChipId}
              onClick={() => onPlaceInBucket(bucket.id)}
            >
              <span className="bucket__name">{bucket.name}</span>
              <span className="bucket__description">{bucket.description}</span>
            </button>
            <ul className="bucket__placed">
              {placed[bucket.id].map((chip) => (
                <li key={chip.id}>{chip.label}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
