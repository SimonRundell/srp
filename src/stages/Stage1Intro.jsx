/**
 * @fileoverview Stage 1 - introduces the messy process_order function and
 * the problem SRP solves, mirroring the "Look at this function" slide.
 * @author Simon Rundell
 * @license CC BY-NC-SA 4.0
 */
import CodeBlock from '../components/CodeBlock.jsx';
import UncleBob from '../components/UncleBob.jsx';
import { INTRO_QUESTIONS, INTRO_QUOTE, MESSY_ORDER_CODE } from '../data/lessonContent.js';

/**
 * @param {Object} props
 * @param {() => void} props.onNext
 * @returns {JSX.Element}
 */
export default function Stage1Intro({ onNext }) {
  return (
    <section className="stage">
      <UncleBob mood="says" quote={INTRO_QUOTE} />

      <h2>Look at this function</h2>
      <CodeBlock code={MESSY_ORDER_CODE} tone="messy" label="process_order()" />

      <ul className="reflection-list">
        {INTRO_QUESTIONS.map((question) => (
          <li key={question}>{question}</li>
        ))}
      </ul>
      <p className="stage__callout">This function has multiple responsibilities.</p>

      <button type="button" className="btn btn--primary" onClick={onNext}>
        Let's sort it out →
      </button>
    </section>
  );
}
