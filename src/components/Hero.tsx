import { ArrowDown } from "lucide-react";

export function Hero() {
  return (
    <section
      id="top"
      className="container-x pb-14 pt-16 text-center sm:pb-20 sm:pt-28"
    >
      <p className="text-[0.9375rem] font-medium text-secondary">
        Studio numérique
      </p>
      <h1 className="mx-auto mt-5 max-w-4xl font-display text-[2.875rem] font-extrabold leading-[1] tracking-[-0.035em] sm:text-7xl lg:text-[5.5rem]">
        Des sites et des apps <span className="text-display">qui servent</span>{" "}
        vraiment.
      </h1>
      <p className="mx-auto mt-6 max-w-2xl text-body text-secondary sm:text-xl sm:leading-relaxed">
        On conçoit et on développe des sites, des applications web et mobiles
        pour les clubs, les associations et les petites entreprises. De l'idée à
        la mise en ligne, avec un seul interlocuteur.
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <a href="#contact" className="btn-primary">
          Parler de votre projet
        </a>
        <a href="#realisations" className="btn-secondary">
          Voir les réalisations <ArrowDown size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
