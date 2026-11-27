type MarkProps = { className?: string; eyes?: string };

/**
 * Symbole MiouKi : le M aux oreilles de chat (voir brand/logo).
 * Le trait suit la couleur du texte (currentColor) pour marcher en clair et en sombre.
 */
export function LogoMark({ className = 'h-8 w-8', eyes = 'rgb(var(--display))' }: MarkProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path
        d="M9 56 12.5 8 32 31 51.5 8 55 56"
        fill="none"
        stroke="currentColor"
        strokeWidth="8"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <circle cx="23" cy="44" r="3.6" fill={eyes} />
      <circle cx="41" cy="44" r="3.6" fill={eyes} />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark className="h-7 w-7" />
      <span className="font-display text-xl font-extrabold tracking-tight">
        Miou<span className="text-display">Ki</span>
      </span>
    </span>
  );
}
