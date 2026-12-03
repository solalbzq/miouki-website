const faq = [
  {
    q: 'La maquette est vraiment gratuite ?',
    a: "Oui. On vous prépare un aperçu de votre site ou de vos publications, à vos couleurs. Si ça ne vous plaît pas, vous ne payez rien et on en reste là.",
  },
  {
    q: 'Combien de temps pour avoir mon site ?',
    a: "En général deux à trois semaines entre votre accord et la mise en ligne, selon le temps qu'il faut pour réunir vos textes et vos photos.",
  },
  {
    q: 'Je pourrai modifier mon site moi-même ?',
    a: "Oui, pour les choses du quotidien : horaires, actualités, photos. On vous montre comment faire. Pour le reste, la maintenance à 25 €/mois couvre l'hébergement, les mises à jour et les petites modifications.",
  },
  {
    q: 'Je dois payer tout d’un coup ?',
    a: "Non : un acompte au démarrage, le reste à la mise en ligne. Le prix est fixé avant de commencer, sans surprise.",
  },
  {
    q: 'Vous travaillez seulement à Montpellier et à Nîmes ?',
    a: "On aime se déplacer dans la région pour se rencontrer, mais on travaille aussi très bien à distance, partout en France.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-14 border-t border-line/10 py-24" aria-labelledby="faq-titre">
      <div className="container-x">
        <h2 id="faq-titre" className="h2">
          Vos questions.
        </h2>
        <div className="mt-12 max-w-3xl divide-y divide-line/10 border-y border-line/10">
          {faq.map(({ q, a }) => (
            <details key={q} className="group py-2">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 font-display text-xl font-bold tracking-tight [&::-webkit-details-marker]:hidden">
                {q}
                <span aria-hidden="true" className="text-2xl text-accent transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="pb-4 text-body text-secondary">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
