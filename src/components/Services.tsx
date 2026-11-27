import { Globe, Smartphone, Wrench } from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Sites web",
    text: "Des sites vitrines et des sites de club rapides et clairs, que vous mettez à jour vous-même, sans connaissances techniques.",
  },
  {
    icon: Smartphone,
    title: "Applications web et mobiles",
    text: "Des applications pour iPhone, Android et ordinateur : réservations, suivi en direct, comptes, notifications.",
  },
  {
    icon: Wrench,
    title: "Outils sur mesure",
    text: "Plannings, factures, classements, suivi d'activité : on automatise ce qui vous prend du temps aujourd'hui sur Excel ou à la main.",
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
          Du site vitrine à l'outil métier complet.
        </h2>
        <p className="mt-5 max-w-2xl text-body text-secondary sm:text-xl sm:leading-relaxed">
          Conception, développement, mise en ligne et maintenance : nous nous
          occupons de tout.
        </p>
        <ul className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {services.map(({ icon: Icon, title, text }) => (
            <li key={title}>
              <Icon size={28} strokeWidth={1.75} aria-hidden="true" />
              <h3 className="mt-5 font-display text-2xl font-bold tracking-tight">
                {title}
              </h3>
              <p className="mt-3 text-body text-secondary">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
