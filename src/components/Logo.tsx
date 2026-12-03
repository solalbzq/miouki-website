type MarkProps = { className?: string; eyes?: string };

/**
 * Symbole MiouKi : le M aux oreilles de chat (voir brand/logo).
 * Le trait suit la couleur du texte (currentColor) pour marcher en clair et en sombre.
 */
export function LogoMark({ className = 'h-8 w-8', eyes = 'rgb(var(--display))' }: MarkProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path
        d="M11 53.3 15.1 11 32 32.9 48.9 11 51.6 53.3"
        fill="none"
        stroke="currentColor"
        strokeWidth="8"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <circle cx="23.6" cy="43.2" r="3.3" fill={eyes} />
      <circle cx="39.5" cy="43.2" r="3.3" fill={eyes} />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark className="h-7 w-7" />
      <span className="font-display text-xl font-black tracking-[-0.045em]">
        Miou<span className="text-display">Ki</span>
      </span>
    </span>
  );
}
