import { StepArt } from "./Scene";

const uses = [
  {
    art: "trouve" as const,
    title: "Se faire trouver",
    text: "Une fiche Google complète, un site clair sur téléphone et des infos que Google et les IA comme ChatGPT savent lire.",
  },
  {
    art: "choisi" as const,
    title: "Prendre les demandes",
    text: "Réservations, commandes, inscriptions : tout arrive au même endroit, même quand vous avez les mains prises.",
  },
  {
    art: "revenir" as const,
    title: "Garder le lien",
    text: "Une carte de fidélité, un bon cadeau ou un petit mot, directement dans le téléphone de vos clients.",
  },
];

/** Des idées de ce qu'on peut créer, pas des réalisations. */
const ideas = [
  {
    name: "Ça sort du four",
    text: "Le boulanger appuie sur un bouton, et ses habitués reçoivent un message : le pain est chaud.",
  },
  {
    name: "Il est où, le camion ?",
    text: "Le food-truck partage sa position du jour, et on commande avant d’arriver.",
  },
  {
    name: "Le caviste de poche",
    text: "On dit ce qu’on mange ce soir, l’outil propose une bouteille qui est vraiment en rayon.",
  },
  {
    name: "Le carnet de la voiture",
    text: "Un QR code collé sous le capot : ce que le garage a fait, les photos et la prochaine révision.",
  },
  {
    name: "La date à ne pas oublier",
    text: "On confie ses anniversaires au fleuriste, qui nous écrit une semaine avant avec une idée de bouquet.",
  },
  {
    name: "Qui prend qui ?",
    text: "Le covoiturage du club pour les matchs : qui conduit, combien de places, départ à quelle heure.",
  },
];

export function Services() {
  return (
    <>
      <section id="services" className="chaux" aria-labelledby="services-titre">
        <div className="wrap">
          <h2 id="services-titre">Des outils taillés pour votre comptoir</h2>
          <ul className="steps">
            {uses.map(({ art, title, text }) => (
              <li key={title}>
                <div className="pane"><StepArt kind={art} /></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="exemples" className="bleu" aria-labelledby="exemples-titre">
        <div className="wrap">
          <h2 id="exemples-titre">Quelques idées à l’ardoise</h2>
          <p className="lead">De petits exemples de ce qu’on peut créer. Le vôtre n’y est sûrement pas encore.</p>
          <div className="slate">
            <ul>
              {ideas.map(({ name, text }) => (
                <li key={name}>
                  <h3>{name}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
            <div className="slate-end">
              <p className="big">Et vous, il vous faudrait quoi ?</p>
              <a href="#contact" className="btn btn-sun">Parlons de votre idée</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
