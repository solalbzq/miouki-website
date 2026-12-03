import { Globe, Megaphone, Smartphone } from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Sites web",
    text: "Un site vitrine clair et rapide, lisible sur téléphone, que vous pouvez mettre à jour vous-même. Nom de domaine, mise en ligne et référencement de base compris.",
    price: "À partir de 390 €",
    note: "Maintenance et hébergement : 25 €/mois",
  },
  {
    icon: Smartphone,
    title: "Applications",
    text: "Quand un site ne suffit plus : réservations, suivi en direct, comptes, plannings, notifications. Sur iPhone, Android et ordinateur.",
    price: "Sur devis",
    note: "Après un premier échange gratuit",
  },
  {
    icon: Megaphone,
    title: "Réseaux sociaux",
    text: "Vos comptes Instagram et Facebook animés chaque semaine : visuels à vos couleurs, textes, programmation. Vous gardez la main sur vos comptes.",
    price: "Dès 49 €/mois",
    note: "Sans engagement de durée",
  },
];

export function Services() {
  return (
    <section
      id="services"
      className="scroll-mt-14 border-t border-line/10 py-24"
      aria-labelledby="services-titre"
    >
      <div className="container-x">
        <h2 id="services-titre" className="h2 max-w-3xl">
          Trois façons de vous aider.
        </h2>
        <p className="mt-5 max-w-2xl text-body text-secondary sm:text-xl sm:leading-relaxed">
          Des prix clairs, et une maquette gratuite avant tout engagement.
        </p>
        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {services.map(({ icon: Icon, title, text, price, note }) => (
            <li
              key={title}
              className="flex flex-col rounded-[1.5rem] border border-line/10 bg-raised p-6 sm:p-8"
            >
              <Icon size={28} strokeWidth={1.75} aria-hidden="true" />
              <h3 className="mt-5 font-display text-2xl font-bold tracking-tight">
                {title}
              </h3>
              <p className="mt-3 text-body text-secondary">{text}</p>
              <div className="mt-auto pt-6">
                <p className="font-display text-xl font-extrabold text-accent">{price}</p>
                <p className="mt-1 text-[0.9375rem] text-secondary">{note}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
