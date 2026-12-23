const faq = [
  {
    q: "C’est quoi, un outil digital ?",
    a: "Un site, une appli ou une simple page qui fait une chose utile pour vous : prendre une réservation, garder une fiche client, afficher le plat du jour. Vous et vos clients l’utilisez depuis un téléphone.",
  },
  {
    q: "Combien ça coûte ?",
    a: "Ça dépend de l’outil. On en parle d’abord ensemble, puis vous recevez un devis détaillé avant de commencer. Le premier échange ne vous engage à rien.",
  },
  {
    q: 'Combien de temps pour avoir mon site ?',
    a: "En général deux à trois semaines entre votre accord et la mise en ligne, selon le temps qu’il faut pour réunir vos textes et vos photos.",
  },
  {
    q: 'Je pourrai modifier mon site moi-même ?',
    a: "Oui, pour les choses du quotidien : horaires, actualités, photos. On vous montre comment faire. Pour le reste, vous nous écrivez.",
  },
  {
    q: 'Pourquoi parler de ChatGPT ?',
    a: "Parce que de plus en plus de gens demandent à une IA où manger, où se faire couper les cheveux ou quel club rejoindre. Les IA citent les commerces dont les infos sont complètes et cohérentes partout : fiche Google, site, annuaires, avis. On s’en occupe pour vous.",
  },
  {
    q: 'Vous travaillez seulement à Montpellier et à Nîmes ?',
    a: "On aime se déplacer dans la région pour se rencontrer, mais on travaille aussi très bien à distance, partout en France.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="chaux" aria-labelledby="faq-titre">
      <div className="wrap faq">
        <h2 id="faq-titre">Vos questions, nos réponses</h2>
        <div>
          {faq.map(({ q, a }, i) => (
            <details key={q} open={i === 0}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
