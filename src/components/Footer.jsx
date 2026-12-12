/**
 * @fileoverview Page footer: Creative Commons licence notice and the
 * college branding banner used across teaching apps.
 * @author Simon Rundell
 * @license CC BY-NC-SA 4.0
 */
import CMFloatAd from '../cmFloatAd.jsx';

export default function Footer() {
  return (
    <footer className="site-footer">
      <a
        href="https://creativecommons.org/licenses/by-nc-sa/4.0/"
        target="_blank"
        rel="noreferrer"
        className="site-footer__licence"
      >
        <img src="/CC_BY_NC_SA.png" alt="Creative Commons Attribution-NonCommercial-ShareAlike 4.0" height="31" />
        <span>Attribution required · non-commercial use only · share-alike</span>
      </a>
      <CMFloatAd />
    </footer>
  );
}
