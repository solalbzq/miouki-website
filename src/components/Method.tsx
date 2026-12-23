import { Boule } from './Scene';

const steps = [
  {
    title: 'On boit un café',
    text: "On se rencontre ou on s’appelle pour comprendre ce dont vous avez besoin. Ensuite, vous recevez une proposition claire, et vous décidez.",
  },
  {
    title: 'On construit',
    text: 'On avance par petites étapes et vous pouvez tester très vite. Vous voyez le projet prendre forme et vous donnez votre avis tout du long.',
  },
  {
    title: 'On vous donne les clés',
    text: "On met tout en ligne et on vous montre comment l’utiliser. Ensuite, on reste là pour les corrections et les nouvelles idées.",
  },
];

export function Method() {
  return (
    <section id="methode" className="gravier" aria-labelledby="methode-titre">
      <div className="wrap">
        <h2 id="methode-titre">À chaque étape, on se rapproche du but</h2>
        <ol className="boules">
          {steps.map((s, i) => (
            <li key={s.title}>
              <Boule gap={[190, 95, 0][i]} />
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
