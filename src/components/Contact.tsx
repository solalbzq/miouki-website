import { Instagram } from 'lucide-react';
import { CONTACT_EMAIL } from '../data';
import { Window } from './Scene';

const bulbs = Array.from({ length: 13 }, (_, i) => {
  const t = i / 12;
  return [t * 1200, 14 + 4 * 62 * t * (1 - t)];
});

export function Contact() {
  const subject = encodeURIComponent('Mon idée d’outil avec MiouKi');
  return (
    <section id="contact" className="nuit" aria-labelledby="contact-titre">
      <svg className="guinguette" viewBox="0 0 1200 110" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 14Q600 138 1200 14" fill="none" stroke="#0B1428" strokeWidth="4" />
      </svg>
      <div className="bulbs" aria-hidden="true">
        {bulbs.map(([x, y]) => <i key={x} style={{ left: `${x / 12}%`, top: `${y / 1.1}%` }} />)}
      </div>
      <div className="wrap hero-grid">
        <div>
          <h2 id="contact-titre">On en parle à la fraîche ?</h2>
          <p className="lead">
            Dites-nous en quelques lignes ce que vous tenez et ce qui vous ferait gagner du temps. Pas besoin de
            savoir comment ça marche, c’est notre métier.
          </p>
          <div className="actions">
            <a href={`mailto:${CONTACT_EMAIL}?subject=${subject}`} className="btn btn-sun">Nous écrire</a>
            <a href="https://ig.me/m/miou_ki" target="_blank" rel="noreferrer" className="btn btn-line">
              <Instagram size={18} aria-hidden="true" /> Sur Instagram
              <span className="sr-only">(nouvel onglet)</span>
            </a>
          </div>
          <p className="place">
            <a href={`mailto:${CONTACT_EMAIL}?subject=${subject}`}>{CONTACT_EMAIL}</a>
          </p>
        </div>
        <div className="window-btn"><Window open night /></div>
      </div>
    </section>
  );
}
