import { ArrowUpRight } from 'lucide-react';
import { projects, type Project } from '../data';

function Kind({ p }: { p: Project }) {
  if (!p.kindLink || !p.kind.includes(p.kindLink.text)) return <>{p.kind}</>;
  const [before, after] = p.kind.split(p.kindLink.text);
  return (
    <>
      {before}
      <a href={p.kindLink.url} target="_blank" rel="noreferrer">
        {p.kindLink.text}
        <span className="sr-only"> (nouvel onglet)</span>
      </a>
      {after}
    </>
  );
}

function Poster({ p }: { p: Project }) {
  return (
    <article className={`poster ${p.tone}`}>
      <img src={p.image} alt={p.imageAlt} loading="lazy" width={1920} height={1080} style={{ backgroundColor: p.bg }} />
      <div>
        <h3>{p.name}</h3>
        <p className="kind"><Kind p={p} /></p>
        <p>{p.summary}</p>
        {p.parts && (
          <ul>
            {p.parts.map((part) => (
              <li key={part.title}>
                <strong>{part.title}</strong>
                {part.text}
              </li>
            ))}
          </ul>
        )}
        {p.teaser && <p>{p.teaser}</p>}
        {p.links.filter((l) => l.url).map((l) => (
          <a key={l.label} href={l.url} target="_blank" rel="noreferrer" className="btn btn-paper">
            {l.label} <ArrowUpRight size={18} aria-hidden="true" />
            <span className="sr-only">(nouvel onglet)</span>
          </a>
        ))}
      </div>
    </article>
  );
}

export function Work() {
  return (
    <section id="realisations" className="chaux" aria-labelledby="realisations-titre">
      <div className="wrap">
        <h2 id="realisations-titre">Ce qu’on a déjà créé</h2>
        <div className="posters">
          {projects.map((p) => <Poster key={p.name} p={p} />)}
        </div>
      </div>
    </section>
  );
}
