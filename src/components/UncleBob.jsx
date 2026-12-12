/**
 * @fileoverview Uncle Bob mascot with a speech bubble. mood selects which
 * portrait shows: "says" for neutral teaching, "happy" for success,
 * "sad" for a wrong attempt.
 * @author Simon Rundell
 * @license CC BY-NC-SA 4.0
 */

const PORTRAITS = {
  says: { src: '/uncle_bob_says.png', alt: 'Uncle Bob explaining a point' },
  happy: { src: '/happy_uncle_bob.png', alt: 'Uncle Bob smiling' },
  sad: { src: '/sad_uncle_bob.png', alt: 'Uncle Bob looking disappointed' },
};

/**
 * @param {Object} props
 * @param {'says' | 'happy' | 'sad'} [props.mood='says']
 * @param {string} props.quote
 * @returns {JSX.Element}
 */
export default function UncleBob({ mood = 'says', quote }) {
  const portrait = PORTRAITS[mood];
  return (
    <div className="uncle-bob">
      <img className="uncle-bob__portrait" src={portrait.src} alt={portrait.alt} />
      <p className="uncle-bob__bubble">{quote}</p>
    </div>
  );
}
