/**
 * @fileoverview Styled, read-only Python code display. Code is shown as
 * text only - this activity never executes it.
 * @author Simon Rundell
 * @license CC BY-NC-SA 4.0
 */

/**
 * @param {Object} props
 * @param {string} props.code
 * @param {'neutral' | 'messy' | 'clean'} [props.tone='neutral']
 * @param {string} [props.label]
 * @returns {JSX.Element}
 */
export default function CodeBlock({ code, tone = 'neutral', label }) {
  return (
    <div className={`code-block code-block--${tone}`}>
      {label && <p className="code-block__label">{label}</p>}
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}
