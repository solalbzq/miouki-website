import { ArrowDown } from "lucide-react";

export function Hero() {
  return (
    <section
      id="top"
      className="container-x pb-14 pt-16 text-center sm:pb-20 sm:pt-28"
    >
      <p className="text-[0.9375rem] font-medium text-secondary">
        Studio numérique · Montpellier et Nîmes
      </p>
      <h1 className="mx-auto mt-5 max-w-4xl font-display text-[2.875rem] font-black leading-[1] tracking-[-0.045em] sm:text-7xl lg:text-[5.5rem]">
        Des sites et des apps <span className="text-display">qui servent</span>{" "}
        vraiment.
      </h1>
      <p className="mx-auto mt-6 max-w-2xl text-body text-secondary sm:text-xl sm:leading-relaxed">
        Sites, applis et réseaux sociaux pour les commerces, les pros et les
        clubs. De l'idée à la mise en ligne, avec un seul interlocuteur, et une
        maquette gratuite pour voir le résultat avant de vous engager.
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <a href="#contact" className="btn-primary">
          Demander ma maquette gratuite
        </a>
        <a href="#realisations" className="btn-secondary">
          Voir les réalisations <ArrowDown size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
