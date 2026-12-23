import { useState } from 'react';
import { PlaneShade, Window } from './Scene';

export function Hero() {
  const [open, setOpen] = useState(false);
  return (
    <section id="top" className="wall hero">
      <PlaneShade />
      <div className="wrap hero-grid">
        <div>
          <h1>Faites la sieste, on garde la boutique.</h1>
          <p className="lead">
            On crée des outils digitaux sur mesure pour les commerces et les clubs : réservation, commande,
            fidélité, site. Dites-nous ce qu’il vous faudrait, on vous dit comment on le ferait.
          </p>
          <div className="actions">
            <a href="#contact" className="btn btn-ink">Parlons de votre idée</a>
            <a href="#exemples" className="btn btn-line">Voir des exemples</a>
          </div>
          <p className="place">Entre Nîmes et Montpellier</p>
        </div>
        <button type="button" className="window-btn" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-describedby="sieste">
          <span className="sr-only">{open ? 'Refermer les volets' : 'Ouvrir les volets'}</span>
          <Window open={open} />
          <span className="knock" aria-hidden="true">{open ? 'Refermer, il fait chaud' : 'Toquez aux volets'}</span>
        </button>
        <p id="sieste" className="sr-only" aria-live="polite">
          {open ? "Exemple de ce qui arrive pendant la sieste : une réservation pour ce soir, un avis 5 étoiles, une carte de fidélité complétée." : ''}
        </p>
      </div>
    </section>
  );
}
