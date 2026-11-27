import { Instagram, Linkedin } from 'lucide-react';
import { FOUNDER, SOCIALS } from '../data';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="border-t border-line/10 py-10">
      <div className="container-x flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <Logo />
          <p className="text-sm text-secondary">
            by{' '}
            <a
              href={FOUNDER.url}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-content underline-offset-4 hover:text-accent hover:underline"
            >
              {FOUNDER.name}
            </a>
          </p>
        </div>
        <div className="flex flex-col gap-4 sm:items-end">
          <div className="flex gap-2">
            <a
              href={SOCIALS.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="MiouKi sur Instagram"
              className="grid h-11 w-11 place-items-center rounded-full border border-line/15 transition hover:border-content hover:bg-content hover:text-surface"
            >
              <Instagram size={18} />
            </a>
            <a
              href={SOCIALS.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="MiouKi sur LinkedIn"
              className="grid h-11 w-11 place-items-center rounded-full border border-line/15 transition hover:border-content hover:bg-content hover:text-surface"
            >
              <Linkedin size={18} />
            </a>
          </div>
          <p className="text-sm text-secondary">
            © {new Date().getFullYear()} MiouKi ·{' '}
            <a href="/mentions-legales.html" className="underline-offset-4 hover:text-content hover:underline">
              Mentions légales
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
