/**
 * @fileoverview Stage 3 - before/after comparison and the "why it matters"
 * checklist, mirroring the "Why One Responsibility?" and "Applying SRP"
 * slides.
 * @author Simon Rundell
 * @license CC BY-NC-SA 4.0
 */
import CodeBlock from '../components/CodeBlock.jsx';
import UncleBob from '../components/UncleBob.jsx';
import { CLEAN_ORDER_CODE, MESSY_ORDER_CODE, WHY_IT_MATTERS } from '../data/lessonContent.js';

/**
 * @param {Object} props
 * @param {() => void} props.onNext
 * @returns {JSX.Element}
 */
export default function Stage3Reveal({ onNext }) {
  return (
    <section className="stage">
      <UncleBob mood="happy" quote="Now each function does ONE job. That's the Single Responsibility Principle!" />

      <h2>Before and after</h2>
      <div className="before-after">
        <CodeBlock code={MESSY_ORDER_CODE} tone="messy" label="Before — one function, many jobs" />
        <CodeBlock code={CLEAN_ORDER_CODE} tone="clean" label="After — four functions, one job each" />
      </div>

      <div className="why-grid">
        <div className="why-grid__column why-grid__column--before">
          <h3>Before, it was:</h3>
          <ul>
            {WHY_IT_MATTERS.before.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
        <div className="why-grid__column why-grid__column--after">
          <h3>Now it:</h3>
          <ul>
            {WHY_IT_MATTERS.after.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      </div>

      <button type="button" className="btn btn--primary" onClick={onNext}>
        Try it yourself →
      </button>
    </section>
  );
}
