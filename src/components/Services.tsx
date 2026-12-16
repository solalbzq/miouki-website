import { Check, Globe, Repeat, Search } from "lucide-react";

const NB = " ";

const steps = [
  {
    icon: Search,
    title: "Être trouvé",
    text: "Votre fiche Google complète et juste, avec un QR code pour récolter des avis. Puis un suivi chaque mois, y compris ce que répond ChatGPT quand on cherche votre métier dans votre ville.",
    price: `Dès 149${NB}€`,
  },
  {
    icon: Globe,
    title: "Être choisi",
    text: "Un site clair et rapide, lisible sur téléphone, que vous mettez à jour vous-même. Référencement local et IA compris : horaires et infos lisibles par Google et par les IA.",
    price: `Dès 490${NB}€`,
  },
  {
    icon: Repeat,
    title: "Faire revenir",
    text: "Une carte de fidélité numérique dans le téléphone de vos clients, avec un simple QR code en caisse. Et des outils sur mesure : réservation, commande à table, inscriptions et planning de club.",
    price: `Dès 29${NB}€/mois`,
  },
];

type Pack = {
  title: string;
  badge?: string;
  price: string;
  start?: string;
  then?: string;
  perDay?: string;
  alternative?: string;
  once: string[];
  everyMonth: string[];
};

const monthlyBase = [
  "Hébergement, nom de domaine, sauvegardes et sécurité",
  "Vos petites modifications : horaires, textes, photos",
  "2 publications par mois sur votre fiche Google",
  "Réponses à vos avis Google",
  "Vos infos à jour partout (PagesJaunes, Mappy…)",
  "Ce que ChatGPT dit de vous, vérifié chaque mois",
  "Un bilan mensuel : vues, appels, itinéraires",
];

const packs: Pack[] = [
  {
    title: "Pack Visible",
    badge: "Recommandé pour démarrer",
    price: `89${NB}€/mois`,
    start: `0${NB}€ au départ`,
    then: `pendant 12 mois, puis 49${NB}€/mois`,
    perDay: `soit moins de 3${NB}€ par jour la première année`,
    alternative: `Ou 490${NB}€ une fois, puis 49${NB}€/mois, sans engagement.`,
    once: ["Fiche Google complète", "Site vitrine"],
    everyMonth: monthlyBase,
  },
  {
    title: "Pack Fidèle",
    price: `109${NB}€/mois`,
    start: `0${NB}€ au départ`,
    then: `pendant 12 mois, puis 69${NB}€/mois`,
    perDay: `soit moins de 4${NB}€ par jour la première année`,
    alternative: `Ou 490${NB}€ une fois, puis 69${NB}€/mois, sans engagement.`,
    once: ["Fiche Google complète", "Site vitrine", "Carte de fidélité installée"],
    everyMonth: [
      "Tout le suivi du Pack Visible",
      "Carte de fidélité : clients et tampons illimités",
      "Messages à vos clients (« -10 % cette semaine »)",
    ],
  },
  {
    title: "Pack Club",
    price: "Sur devis",
    once: ["Site du club", "Inscriptions et planning en ligne", "Page partenaires"],
    everyMonth: ["Hébergement, sauvegardes et petites modifications"],
  },
];

function List({ items }: { items: string[] }) {
  return (
    <ul className="mt-2 space-y-1.5">
      {items.map((t) => (
        <li key={t} className="flex gap-2 text-[0.9375rem] text-secondary">
          <Check size={16} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export function Services() {
  return (
    <section
      id="services"
      className="scroll-mt-14 border-t border-line/10 py-24"
      aria-labelledby="services-titre"
    >
      <div className="container-x">
        <h2 id="services-titre" className="h2 max-w-3xl">
          Trois étapes pour remplir votre boutique.
        </h2>

        <div className="mt-8 flex flex-col items-start gap-4 rounded-[1.5rem] bg-content/[0.05] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <p className="max-w-2xl text-body sm:text-xl sm:leading-relaxed">
            <strong>Commencez par un bilan gratuit.</strong>{" "}
            <span className="text-secondary">
              On regarde votre fiche Google, votre site et ce que disent les IA,
              et on vous dit ce qui bloque. Sans engagement.
            </span>
          </p>
          <a href="#contact" className="btn-primary shrink-0">
            Recevoir mon bilan gratuit
          </a>
        </div>

        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, text, price }) => (
            <li
              key={title}
              className="flex flex-col rounded-[1.5rem] border border-line/10 bg-raised p-6 sm:p-8"
            >
              <Icon size={28} strokeWidth={1.75} aria-hidden="true" />
              <h3 className="mt-5 font-display text-2xl font-bold tracking-tight">
                {title}
              </h3>
              <p className="mt-3 text-body text-secondary">{text}</p>
              <p className="mt-auto pt-6 font-display text-xl font-extrabold text-accent">
                {price}
              </p>
            </li>
          ))}
        </ul>

        <h3 className="mt-20 font-display text-3xl font-bold tracking-tight">
          Ou tout ensemble, en pack.
        </h3>
        <ul className="mt-8 grid items-start gap-6 md:grid-cols-3">
          {packs.map((p) => (
            <li
              key={p.title}
              className={
                "relative flex flex-col rounded-[1.5rem] p-6 sm:p-8 " +
                (p.badge
                  ? "border-2 border-accent bg-raised shadow-lg md:-mt-4"
                  : "border border-line/10")
              }
            >
              {p.badge && (
                <span className="absolute -top-3.5 left-6 rounded-full bg-accent px-3 py-1 text-[0.8125rem] font-semibold text-on-accent">
                  {p.badge}
                </span>
              )}
              <h4 className="font-display text-2xl font-bold tracking-tight">{p.title}</h4>
              <div className="mt-4">
                {p.start && (
                  <p className="font-display text-xl font-bold">{p.start}</p>
                )}
                <p className="mt-1 font-display text-3xl font-extrabold text-accent">
                  {p.price}
                </p>
                {p.then && <p className="mt-1 font-semibold">{p.then}</p>}
                {p.perDay && (
                  <p className="mt-1 text-[0.9375rem] text-secondary">{p.perDay}</p>
                )}
                {p.alternative && (
                  <p className="mt-4 border-t border-line/10 pt-4 text-[0.9375rem] text-secondary">
                    {p.alternative}
                  </p>
                )}
              </div>
              <p className="mt-6 text-[0.9375rem] font-semibold">Une fois</p>
              <List items={p.once} />
              <p className="mt-5 text-[0.9375rem] font-semibold">Chaque mois</p>
              <List items={p.everyMonth} />
            </li>
          ))}
        </ul>

        <div className="mt-8 space-y-2 text-[0.9375rem] text-secondary">
          <p>
            <strong className="text-content">Packs Visible et Fidèle : le site est à vous.</strong>{" "}
            Avec 0{NB}€ au départ, vous vous engagez 12 mois, puis vous arrêtez quand vous voulez.
            Avec 490{NB}€ au départ, c'est sans engagement dès le premier jour.
          </p>
          <p>
            Outils sur mesure (réservation, commande à table, appli de club) : dès 790{NB}€, sur devis.
            En option, publicité locale Google ou Meta : 99{NB}€/mois + votre budget publicitaire.
          </p>
        </div>
      </div>
    </section>
  );
}
