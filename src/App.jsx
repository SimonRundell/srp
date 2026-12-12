/**
 * @fileoverview Root component. Drives the five-stage SRP activity as a
 * simple state machine - no router needed for a single linear activity.
 * @author Simon Rundell
 * @license CC BY-NC-SA 4.0
 */
import { useState } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Stage1Intro from './stages/Stage1Intro.jsx';
import Stage2Sort from './stages/Stage2Sort.jsx';
import Stage3Reveal from './stages/Stage3Reveal.jsx';
import Stage4Stretch from './stages/Stage4Stretch.jsx';
import Stage5Complete from './stages/Stage5Complete.jsx';
import { useProgress } from './hooks/useProgress.js';

const STAGE_ORDER = ['intro', 'sort', 'reveal', 'stretch', 'complete'];

function App() {
  const [stageIndex, setStageIndex] = useState(0);
  const { score, bestScore, addScore, resetScore } = useProgress();
  const stageId = STAGE_ORDER[stageIndex];

  const goNext = () => setStageIndex((i) => Math.min(i + 1, STAGE_ORDER.length - 1));
  const restart = () => {
    resetScore();
    setStageIndex(0);
  };

  return (
    <div className="app-shell">
      <Header currentStageId={stageId} score={score} />

      <main>
        {stageId === 'intro' && <Stage1Intro onNext={goNext} />}
        {stageId === 'sort' && <Stage2Sort onNext={goNext} onScore={addScore} />}
        {stageId === 'reveal' && <Stage3Reveal onNext={goNext} />}
        {stageId === 'stretch' && <Stage4Stretch onNext={goNext} onScore={addScore} />}
        {stageId === 'complete' && <Stage5Complete score={score} bestScore={bestScore} onRestart={restart} />}
      </main>

      <Footer />
    </div>
  );
}

export default App;
