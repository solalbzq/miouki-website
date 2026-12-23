import { Instagram, Linkedin } from 'lucide-react';
import { FOUNDER, SOCIALS } from '../data';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="pied py-10">
      <div className="wrap flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <Logo />
          <p className="text-sm">
            by{' '}
            <a
              href={FOUNDER.url}
              target="_blank"
              rel="noreferrer"
              className="font-medium underline-offset-4 hover:underline"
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
              className="grid h-11 w-11 place-items-center rounded-full rond"
            >
              <Instagram size={18} />
            </a>
            <a
              href={SOCIALS.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="MiouKi sur LinkedIn"
              className="grid h-11 w-11 place-items-center rounded-full rond"
            >
              <Linkedin size={18} />
            </a>
          </div>
          <p className="text-sm">
            © {new Date().getFullYear()} MiouKi ·{' '}
            <a href="/mentions-legales.html" className="underline-offset-4 hover:underline">
              Mentions légales
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
