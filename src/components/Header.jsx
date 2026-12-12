/**
 * @fileoverview Page header: title, stage indicator and running score.
 * @author Simon Rundell
 * @license CC BY-NC-SA 4.0
 */
import ProgressStages from './ProgressStages.jsx';

/**
 * @param {Object} props
 * @param {string} props.currentStageId
 * @param {number} props.score
 * @returns {JSX.Element}
 */
export default function Header({ currentStageId, score }) {
  return (
    <header className="app-header">
      <div className="app-header__top">
        <h1>Uncle Bob's SRP Workshop</h1>
        <p className="app-header__score">
          Score: <strong>{score}</strong>
        </p>
      </div>
      <ProgressStages currentStageId={currentStageId} />
    </header>
  );
}
