const faq = [
  {
    q: "C'est quoi, le bilan gratuit ?",
    a: "Une page claire sur votre présence en ligne : votre fiche Google, votre place sur Google Maps, ce que répond ChatGPT quand on cherche votre métier dans votre ville, votre site sur téléphone, et les 3 actions à faire en priorité. C'est gratuit et sans engagement.",
  },
  {
    q: 'Pourquoi parler de ChatGPT ?',
    a: "Parce que de plus en plus de gens demandent à une IA où manger, où se faire couper les cheveux ou quel club rejoindre. Les IA citent les commerces dont les infos sont complètes et cohérentes partout : fiche Google, site, annuaires, avis. On s'en occupe pour vous.",
  },
  {
    q: 'Combien de temps pour avoir mon site ?',
    a: "En général deux à trois semaines entre votre accord et la mise en ligne, selon le temps qu'il faut pour réunir vos textes et vos photos.",
  },
  {
    q: 'Je pourrai modifier mon site moi-même ?',
    a: "Oui, pour les choses du quotidien : horaires, actualités, photos. On vous montre comment faire. Pour le reste, l'abonnement de votre pack comprend l'hébergement, la maintenance et les petites modifications.",
  },
  {
    q: 'Je dois payer tout d’un coup ?',
    a: "Non. Avec les packs Visible et Fidèle, vous choisissez : 0 € au départ et un abonnement avec 12 mois d'engagement, ou 490 € une fois et un abonnement moins cher dès le premier mois, sans engagement. Le prix est fixé avant de commencer, sans surprise.",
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
