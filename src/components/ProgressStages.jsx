/**
 * @fileoverview Top-of-page stage indicator for the four lesson stages.
 * @author Simon Rundell
 * @license CC BY-NC-SA 4.0
 */

const STAGES = [
  { id: 'intro', label: 'Spot It' },
  { id: 'sort', label: 'Sort It' },
  { id: 'reveal', label: 'See It' },
  { id: 'stretch', label: 'Apply It' },
  { id: 'complete', label: 'Certified' },
];

/**
 * @param {Object} props
 * @param {string} props.currentStageId
 * @returns {JSX.Element}
 */
export default function ProgressStages({ currentStageId }) {
  const currentIndex = STAGES.findIndex((s) => s.id === currentStageId);
  return (
    <ol className="stages" aria-label="Lesson progress">
      {STAGES.map((stage, index) => (
        <li
          key={stage.id}
          className={[
            'stages__item',
            index === currentIndex && 'stages__item--current',
            index < currentIndex && 'stages__item--done',
          ]
            .filter(Boolean)
            .join(' ')}
          aria-current={index === currentIndex ? 'step' : undefined}
        >
          <span className="stages__dot">{index < currentIndex ? '✓' : index + 1}</span>
          <span className="stages__label">{stage.label}</span>
        </li>
      ))}
    </ol>
  );
}
