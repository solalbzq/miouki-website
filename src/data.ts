export const CONTACT_EMAIL = 'contact@miouki.fr';

export const SOCIALS = {
  instagram: 'https://www.instagram.com/miou_ki/',
  linkedin: 'https://www.linkedin.com/company/miouki/',
};

export const FOUNDER = { name: 'Solal Bouzanquet', url: 'https://solal.bzq.fr' };

export type Project = {
  name: string;
  kind: string;
  /** Facultatif : un mot de `kind` rendu cliquable (ex. un partenaire). */
  kindLink?: { text: string; url: string };
  summary: string;
  /** Facultatif : plusieurs outils pour un même client, présentés séparément dans la carte. */
  parts?: { title: string; text: string }[];
  /** Facultatif : absent pour nos propres produits. */
  role?: string;
  /** Petite phrase discrète sous le résumé (clin d'œil). */
  teaser?: string;
  /** Liens publics (aucun pour un outil interne) ; un lien sans url n’est pas affiché. */
  links: { label: string; url: string }[];
  image: string;
  imageAlt: string;
  imageFit: 'cover' | 'contain';
  bg?: string;
  /** Couleur de l’affiche. */
  tone: 'terre' | 'volet' | 'encre';
};

/** Le premier projet est mis en avant (grande carte, avec les oreilles du chat). */
export const projects: Project[] = [
  {
    name: 'Tennis Club de Beauvoisin',
    kind: 'Client, les outils numériques du club',
    summary: 'Au fil des besoins du club, trois outils qui simplifient la vie des bénévoles et des joueurs.',
    parts: [
      {
        title: 'Le site officiel',
        text: 'Actualités, événements et photos, que les bénévoles mettent à jour eux-mêmes.',
      },
      {
        title: 'La Ligue des Champions',
        text: 'Le classement « défi » du club, en direct : les joueurs déclarent leurs matchs et le classement suit.',
      },
      {
        title: 'La gestion du tournoi',
        text: 'Pour le tournoi Octobre Rose : équipes, poules, tableau final, planning des matchs et classement, au même endroit.',
      },
    ],
    role: 'Observer les besoins du club et les mettre en place',
    links: [],
    image: '/img/tcb.webp',
    imageAlt: 'Les courts du Tennis Club de Beauvoisin',
    imageFit: 'cover',
    tone: 'terre',
  },
  {
    name: 'Linja',
    kind: 'MiouKi × Flem, app mobile et web',
    summary:
      "Le suivi des bus TanGo en temps réel à Nîmes : position des bus sur la carte, lignes, arrêts et estimations d’arrivée, pour ne plus attendre à l’aveugle.",
    teaser: "D’autres villes à venir…",
    links: [
      { label: 'Voir Linja', url: 'https://linja.bzq.fr' },
    ],
    kindLink: { text: 'Flem', url: 'https://flem.tv' },
    image: '/img/linja.webp',
    imageAlt: 'Linja sur trois téléphones : la carte des bus, le détail de la ligne 6 et la liste des lignes',
    imageFit: 'cover',
    tone: 'volet',
    bg: '#FFFFFF',
  },
  {
    name: 'Éveil Collectif',
    kind: 'Client, outil de gestion',
    summary:
      "Une application pour gérer les intérimaires du médico-social : missions disponibles, plannings, suivi des affectations et facturation, sur mobile et sur le web.",
    role: "Faciliter la communication et la gestion des intérimaires, avec une application pensée et construite de A à Z",
    links: [],
    image: '/img/eveilco.webp',
    imageAlt: "L’application sur trois téléphones : les missions disponibles, le détail d’une mission et le suivi de ses missions",
    imageFit: 'cover',
    tone: 'encre',
    bg: '#FFFFFF',
  },
];
