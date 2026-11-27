import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Logo } from './Logo';

const links = [
  { href: '#realisations', label: 'Réalisations' },
  { href: '#services', label: 'Services' },
  { href: '#methode', label: 'Méthode' },
];

/** Barre de navigation flottante : seul élément translucide de la page (couche fonctionnelle). */
export function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line/10 bg-surface/80 backdrop-blur-xl backdrop-saturate-150 supports-[not(backdrop-filter:blur(1px))]:bg-surface">
      <nav className="container-x flex h-14 items-center justify-between" aria-label="Navigation principale">
        <a href="#top" aria-label="MiouKi, retour en haut" className="flex min-h-11 items-center">
          <Logo />
        </a>
        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="flex min-h-11 items-center rounded-full px-4 text-[0.9375rem] font-medium text-secondary transition-colors hover:text-content"
            >
              {l.label}
            </a>
          ))}
          <a href="#contact" className="btn-primary ml-3 min-h-9 px-5 text-[0.9375rem]">
            Nous contacter
          </a>
        </div>
        <button
          className="-mr-2 grid h-11 w-11 place-items-center rounded-full md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open}
          aria-controls="menu-mobile"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      {open && (
        <div id="menu-mobile" className="container-x pb-6 md:hidden">
          <ul className="flex flex-col">
            {[...links, { href: '#contact', label: 'Contact' }].map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-12 items-center border-b border-line/10 font-display text-2xl font-bold"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
