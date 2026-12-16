import { Instagram } from 'lucide-react';
import { CONTACT_EMAIL } from '../data';

export function Contact() {
  const subject = encodeURIComponent('Mon bilan gratuit avec MiouKi');
  return (
    <section id="contact" className="scroll-mt-14 pb-24" aria-labelledby="contact-titre">
      <div className="container-x">
        <div className="rounded-[2rem] bg-raised border border-line/10 px-6 py-16 text-center sm:px-14 sm:py-24">
          <h2 id="contact-titre" className="h2 mx-auto max-w-3xl">
            Un projet, une idée, un outil <span className="text-display">qui vous manque</span> ?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-body text-secondary sm:text-xl sm:leading-relaxed">
            Écrivez-nous en quelques lignes : on vous répond rapidement, et on vous envoie votre bilan visibilité gratuit, sans engagement.
          </p>
          <div className="mt-9 flex flex-col items-center gap-3">
            <div className="flex flex-col items-center gap-3 sm:flex-row">
              <a href={`mailto:${CONTACT_EMAIL}?subject=${subject}`} className="btn-primary">
                Nous écrire
              </a>
              <a href="https://ig.me/m/miou_ki" target="_blank" rel="noreferrer" className="btn-secondary gap-2">
                <Instagram size={18} aria-hidden="true" />
                Nous écrire sur Instagram
                <span className="sr-only">(nouvel onglet)</span>
              </a>
            </div>
            <p className="text-[0.9375rem] text-secondary">
              {CONTACT_EMAIL} · Montpellier, Nîmes · à distance partout en France
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
