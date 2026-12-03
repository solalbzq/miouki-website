import { ArrowUpRight } from 'lucide-react';
import { projects, type Project } from '../data';
import { LogoMark } from './Logo';

function Links({ links }: { links: Project['links'] }) {
  return (
    <div className="flex flex-wrap gap-x-6">
      {links
        .filter((l) => l.url)
        .map((l) => (
          <a
            key={l.label}
            href={l.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-accent underline-offset-4 hover:underline"
          >
            {l.label} <ArrowUpRight size={18} aria-hidden="true" />
            <span className="sr-only">(nouvel onglet)</span>
          </a>
        ))}
    </div>
  );
}

function Kind({ p }: { p: Project }) {
  if (!p.kindLink || !p.kind.includes(p.kindLink.text)) return <>{p.kind}</>;
  const [before, after] = p.kind.split(p.kindLink.text);
  return (
    <>
      {before}
      <a
        href={p.kindLink.url}
        target="_blank"
        rel="noreferrer"
        className="underline-offset-4 hover:text-accent hover:underline"
      >
        {p.kindLink.text}
        <span className="sr-only"> (nouvel onglet)</span>
      </a>
      {after}
    </>
  );
}

function ProjectImage({ p, className }: { p: Project; className: string }) {
  return (
    <div className={`overflow-hidden ${className}`} style={{ backgroundColor: p.bg }}>
      <img
        src={p.image}
        alt={p.imageAlt}
        loading="lazy"
        className={`h-full w-full ${p.imageFit === 'contain' ? 'object-contain' : 'object-cover'}`}
      />
    </div>
  );
}

/** Signature : le chat MiouKi dépasse du projet mis en avant, seules ses oreilles se voient. */
function FeaturedProject({ p }: { p: Project }) {
  return (
    <article className="relative pt-12 sm:pt-16">
      <LogoMark
        className="absolute left-1/2 top-0 h-28 w-28 -translate-x-1/2 text-content sm:h-36 sm:w-36"
        eyes="transparent"
      />
      <div className="relative overflow-hidden rounded-[2rem] bg-raised border border-line/10">
        <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:p-14">
          <ProjectImage p={p} className="aspect-[16/10] rounded-2xl" />
          <div>
            <p className="text-[0.9375rem] font-medium text-secondary">
          <Kind p={p} />
        </p>
            <h3 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">{p.name}</h3>
            <p className="mt-5 text-body text-secondary">{p.summary}</p>
            {p.parts && (
              <ul className="mt-6 space-y-4 border-l-2 border-line/10 pl-5">
                {p.parts.map((part) => (
                  <li key={part.title}>
                    <h4 className="font-semibold">{part.title}</h4>
                    <p className="mt-1 text-[0.9375rem] leading-relaxed text-secondary">{part.text}</p>
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-6 text-[0.9375rem] text-secondary">
              <span className="font-semibold text-content">Notre rôle : </span>
              {p.role}
            </p>
            {p.links.some((l) => l.url) && (
              <div className="mt-6">
                <Links links={p.links} />
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

function ProjectCard({ p }: { p: Project }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-[2rem] bg-raised border border-line/10">
      <ProjectImage p={p} className="aspect-[16/9]" />
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <p className="text-[0.9375rem] font-medium text-secondary">
          <Kind p={p} />
        </p>
        <h3 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">{p.name}</h3>
        <p className="mt-4 text-body text-secondary">{p.summary}</p>
        {p.teaser && <p className="mt-3 text-[0.9375rem] italic text-secondary">{p.teaser}</p>}
        {p.role && (
          <p className="mt-4 text-[0.9375rem] text-secondary">
            <span className="font-semibold text-content">Notre rôle : </span>
            {p.role}
          </p>
        )}
        <div className="mt-auto pt-6">
          <Links links={p.links} />
        </div>
      </div>
    </article>
  );
}

export function Work() {
  const [featured, ...others] = projects;
  return (
    <section id="realisations" className="scroll-mt-14 pb-24" aria-labelledby="realisations-titre">
      <div className="container-x">
        <h2 id="realisations-titre" className="sr-only">
          Réalisations
        </h2>
        <FeaturedProject p={featured} />
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {others.map((p) => (
            <ProjectCard key={p.name} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
