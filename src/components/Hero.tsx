import { ArrowDown } from "lucide-react";

export function Hero() {
  return (
    <section
      id="top"
      className="container-x pb-14 pt-16 text-center sm:pb-20 sm:pt-28"
    >
      <p className="text-[0.9375rem] font-medium text-secondary">
        Création d'outils digitaux · Montpellier et Nîmes
      </p>
      <h1 className="mx-auto mt-5 max-w-4xl font-display text-[2.875rem] font-black leading-[1] tracking-[-0.045em] sm:text-7xl lg:text-[5.5rem]">
        <span className="block sm:inline">Être trouvé.</span>{" "}
        <span className="block sm:inline">Être choisi.</span>{" "}
        <span className="block text-display">Faire revenir.</span>
      </h1>
      <p className="mx-auto mt-6 max-w-2xl text-body text-secondary sm:text-xl sm:leading-relaxed">
        On crée les outils digitaux des commerces et des clubs : fiche Google
        et présence sur les IA comme ChatGPT, site, carte de fidélité
        numérique, applis de réservation ou de commande. Pour que vos clients
        vous trouvent, vous choisissent et reviennent.
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <a href="#contact" className="btn-primary">
          Recevoir mon bilan gratuit
        </a>
        <a href="#services" className="btn-secondary">
          Voir l'offre <ArrowDown size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
