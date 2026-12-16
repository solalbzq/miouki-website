const steps = [
  {
    title: 'Premier échange',
    text: "On se rencontre ou on s'appelle pour comprendre ce dont vous avez besoin. On vous prépare un bilan visibilité gratuit et une proposition claire et chiffrée, sans engagement.",
  },
  {
    title: 'On construit',
    text: 'On avance par petites étapes et vous pouvez tester très vite. Vous voyez le projet prendre forme et vous donnez votre avis tout du long.',
  },
  {
    title: 'On met en ligne',
    text: "On met tout en ligne et on vous montre comment l'utiliser. Ensuite, on reste là pour les corrections et les nouvelles idées.",
  },
];

export function Method() {
  return (
    <section id="methode" className="scroll-mt-14 border-t border-line/10 py-24" aria-labelledby="methode-titre">
      <div className="container-x">
        <h2 id="methode-titre" className="h2">
          Vous expliquez, on s'occupe du reste.
        </h2>
        <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((s, i) => (
            <li key={s.title}>
              <span className="font-display text-xl font-bold text-secondary" aria-hidden="true">
                Étape {i + 1}
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight">{s.title}</h3>
              <p className="mt-3 text-body text-secondary">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
