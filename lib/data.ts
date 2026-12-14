/* ------------------------------------------------------------------
   CONTENU DU PORTFOLIO : source unique de vérité.
   Remplacez ou complétez ici les textes, liens et images (dossier /public).
------------------------------------------------------------------- */

export const profile = {
  firstName: "Prince",
  name: "Prince Orland Fokam",
  shortName: "Prince Fokam",
  initials: "PF",
  role: "Développeur Full Stack & DevOps",
  location: "Montpellier, France",
  city: "Montpellier",
  timeZone: "Europe/Paris",
  availability: "Disponible pour une alternance ou un stage",
  email: "fokamprince39@gmail.com",
  cv: "/cv/Prince-Fokam-CV.pdf",
  intro:
    "Étudiant en Mastère à Montpellier, je conçois, déploie et maintiens des applications web et des APIs robustes, de la modélisation des données jusqu'à la mise en production sur serveur.",
  languages: "Français natif, anglais B1",
  extra: "Permis B",
};

export const links = {
  github: "https://github.com/Fokam07",
  github2: "https://github.com/fokamprince-del",
  linkedin: "https://linkedin.com/in/princefokam-9bb412369",
};

export const nav = [
  { id: "profil", label: "Profil" },
  { id: "experiences", label: "Expériences" },
  { id: "projets", label: "Projets" },
  { id: "carnet", label: "Carnet" },
  { id: "contact", label: "Contact" },
];

/* ---------- Sites conçus et hébergés en production ---------- */
export type HostedSite = {
  name: string;
  domain: string;
  url: string;
  description: string;
  stack: string[];
  image: string; // capture d'écran dans /public/sites
  repo?: string;
};

/* ---------- Ce que je recherche ---------- */
export const search = {
  role: "Développeur Full Stack & DevOps",
  contract: "Alternance",
  school: "Mastère DIGINAMIC",
  until: "Jusqu'en août 2027",
  /** une semaine de cours, trois semaines en entreprise */
  rhythm: { school: 1, company: 3 },
  mobility: ["Montpellier", "Paris", "Toulouse"],
  remote: "Télétravail",
};

/* ---------- Carnet de route : les villes du parcours ---------- */
export type StopId = "douala" | "montpellier" | "paris";

export const stops: Record<StopId, { name: string; region: string; coords: string; years: string }> = {
  douala: { name: "Douala", region: "Cameroun", coords: "4,05° N  9,77° E", years: "2021 à 2025" },
  montpellier: { name: "Montpellier", region: "Hérault, France", coords: "43,61° N  3,88° E", years: "Depuis 2025" },
  paris: { name: "Paris", region: "Île-de-France", coords: "48,89° N  2,21° E", years: "2026" },
};

/*
 * Les cadres du carnet, dans l'ordre du trajet.
 * Pour ajouter une photo : la déposer dans public/galerie/ puis ajouter une ligne ici.
 * kind "postcard" = carte texte sans photo (ex. Douala).
 */
export type GalleryItem = {
  kind: "image" | "video" | "postcard";
  stop: StopId;
  /** titre du tampon, en capitales comme sur mes stories */
  title: string;
  /** sous-titre du tampon */
  place: string;
  src?: string;
  poster?: string;
  alt?: string;
  /** cadrage de l'image, ex. "50% 35%" */
  focus?: string;
  /** texte des cartes postales */
  text?: string;
};

export const gallery: GalleryItem[] = [
  {
    kind: "postcard",
    stop: "douala",
    title: "Douala",
    place: "Cameroun, 2021 à 2025",
    text: "Là où tout a commencé : le DUT à l'IUT, la licence chez KEYCE, puis mes premiers projets en entreprise à la Commercial Bank et à l'ASECNA.",
  },
  {
    kind: "image",
    stop: "montpellier",
    title: "Montpellier",
    place: "Mon port d'attache",
    src: "/galerie/montpellier-centre.jpg",
    alt: "Le centre de Montpellier, rue bordée de palmiers sous un ciel bleu",
  },
  {
    kind: "image",
    stop: "montpellier",
    title: "Prince",
    place: "Montpellier, 2026",
    src: "/images/prince.jpg",
    alt: "Portrait de Prince Orland Fokam",
    focus: "50% 35%",
  },
  {
    kind: "image",
    stop: "montpellier",
    title: "Montpellier",
    place: "En formation chez DIGINAMIC",
    src: "/galerie/campus-montpellier.jpg",
    alt: "Mon poste en salle de cours chez DIGINAMIC à Montpellier",
  },
  {
    kind: "image",
    stop: "paris",
    title: "En route",
    place: "Entre deux villes, entre deux pages",
    src: "/galerie/en-train.jpg",
    alt: "Lecture dans le train, paysage du sud qui défile par la fenêtre",
  },
  {
    kind: "image",
    stop: "paris",
    title: "AXA Nanterre",
    place: "Paris, France",
    src: "/galerie/axa-nanterre.jpg",
    alt: "Mon poste de travail chez AXA à Nanterre, vue sur les tours",
  },
  {
    kind: "video",
    stop: "paris",
    title: "En entreprise",
    place: "Mon poste de travail",
    src: "/video/setup-hd.mp4",
    poster: "/video/setup-hd-poster.jpg",
    alt: "Vidéo de mon poste de travail en entreprise",
  },
];

export const hostedSites: HostedSite[] = [
  {
    name: "Maison Couronne",
    domain: "maison-couronne.fr",
    url: "https://maison-couronne.fr",
    description: "Boutique en ligne de tissages naturels, Lace HD et ponytails, avec comptes clients.",
    stack: ["Next.js", "E-commerce", "Comptes clients"],
    image: "/sites/maison-couronne.jpg",
  },
  {
    name: "MMC × BSF",
    domain: "moneymoveclub.fr",
    url: "https://moneymoveclub.fr",
    description: "Accompagnement entrepreneurial, voyages d'affaires et sourcing premium en Chine.",
    stack: ["Site vitrine", "Multipage", "SEO"],
    image: "/sites/moneymoveclub.jpg",
  },
  {
    name: "MMC × BSF School",
    domain: "moneymoveclubschool.fr",
    url: "https://moneymoveclubschool.fr",
    description: "Plateforme de formations entrepreneuriales : parcours, modules spécialisés et accompagnement sur mesure.",
    stack: ["Next.js", "E-learning", "Espace membre"],
    image: "/sites/moneymoveclubschool.jpg",
  },
  {
    name: "Maison Seraphia",
    domain: "maisonseraphia.com",
    url: "https://maisonseraphia.com",
    description: "Boutique de bijoux faits main, avec un espace membre, le Cercle Seraphia.",
    stack: ["Next.js", "E-commerce", "Espace membre"],
    image: "/sites/maisonseraphia.jpg",
  },
  {
    name: "Atelier Gabriella",
    domain: "ateliergabrielladesigner.com",
    url: "https://www.ateliergabrielladesigner.com",
    description: "Site d'une décoratrice de mariage et scénographe d'événements en Île-de-France.",
    stack: ["Site vitrine", "Portfolio", "SEO local"],
    image: "/sites/ateliergabriella.jpg",
  },
  {
    name: "Les Secrets de Diani",
    domain: "lessecretdediani.vercel.app",
    url: "https://lessecretdediani.vercel.app",
    description: "Traiteur, formations en ligne et boutique de kits, avec un front et une API dédiés.",
    stack: ["Next.js", "NestJS", "PostgreSQL", "Redis"],
    image: "/sites/secretdediani.jpg",
    repo: "https://github.com/fokamprince-del/secret-diani",
  },
];

/* ---------- Expériences (ordre chronologique inversé) ---------- */
export type Experience = {
  company: string;
  companyFull?: string;
  role: string;
  period: string;
  location: string;
  image?: string; // photo du bâtiment ou de l'entreprise
  logo?: string;
  logoWide?: boolean; // logo horizontal plutôt que carré ou rond
  highlights: { value: string; label: string }[];
  achievements: string[];
  stack: string[];
};

export const experiences: Experience[] = [
  {
    company: "Royaltys Company",
    role: "Stagiaire Développeur Full Stack",
    period: "Juin à août 2026",
    location: "Limay, Île-de-France",
    // Ajoutez ici : image: "/images/royaltys.jpg", logo: "/logos/royaltys.png"
    highlights: [
      { value: "3", label: "types de plateformes livrées" },
      { value: "VPS", label: "déploiement et administration" },
    ],
    achievements: [
      "Développé en full stack plusieurs plateformes web (e-learning, vitrine, e-commerce) pour des clients réels.",
      "Mis en place une plateforme de formation en ligne qui autonomise les clients et allège la charge de l'équipe.",
      "Déployé et administré les applications sur VPS Hostinger pour garantir fiabilité et disponibilité.",
    ],
    stack: ["Next.js", "NestJS", "PostgreSQL", "Docker", "WordPress", "WooCommerce", "Hostinger"],
  },
  {
    company: "ASECNA Cameroun",
    companyFull: "Agence pour la Sécurité de la Navigation Aérienne en Afrique et à Madagascar",
    role: "Stagiaire Développeur Full Stack, secteur aéronautique",
    period: "Juin à août 2025",
    location: "Douala, Cameroun",
    image: "/images/asecna.jpg",
    logo: "/logos/asecna.jpg",
    highlights: [
      { value: "30 %", label: "de supervision manuelle en moins" },
      { value: "1 h", label: "gagnée chaque jour" },
    ],
    achievements: [
      "Développé CX-Guardian, outil de monitoring en temps réel du système Memotec CX950e.",
      "Automatisé la supervision Telnet (cartographie des ports, contrôles automatiques) pour fiabiliser le suivi réseau.",
      "Déployé une stack conteneurisée dans une approche DevOps orientée monitoring et gestion des incidents.",
    ],
    stack: ["Python", "React", "MySQL", "Docker", "Linux", "WSL", "Telnet"],
  },
  {
    company: "Commercial Bank Cameroun",
    role: "Stagiaire Développement Full Stack",
    period: "Avril à juin 2023",
    location: "Douala, Cameroun",
    image: "/images/commercial-bank.jpg",
    logo: "/logos/commercial-bank.png",
    logoWide: true,
    highlights: [
      { value: "80", label: "utilisateurs par jour" },
      { value: "50 %", label: "de demandes de support en moins" },
    ],
    achievements: [
      "Conçu et modélisé KBASE, base de connaissances en libre-service, dans une banque de plus de 3 000 employés.",
      "Réduit d'environ moitié les demandes de support informatique récurrentes grâce à une documentation centralisée.",
      "Assuré la maintenance et l'évolution de RISK BEAC, et participé à la migration sécurisée d'équipements en production.",
    ],
    stack: ["Laravel", "MySQL", "JavaScript", "Tailwind CSS", "UML", "BPMN", "Réseaux"],
  },
];

/* ---------- Formation ---------- */
export type Education = {
  school: string;
  degree: string;
  period: string;
  location: string;
  detail?: string;
  badge?: string;
  current?: boolean;
  image?: string; // photo du campus
  logo?: string;
  logoWide?: boolean;
};

export const education: Education[] = [
  {
    school: "DIGINAMIC",
    degree: "Mastère Expert en Ingénierie des Systèmes d'Information",
    period: "Diplôme prévu en août 2027",
    location: "Montpellier",
    detail: "Stratégie des systèmes d'information, pilotage de projets, conception et développement d'applications sécurisées, infrastructures DevOps automatisées.",
    badge: "Titre RNCP40573 en cours (3W Academy)",
    current: true,
    image: "/images/diginamic.jpg",
    logo: "/logos/diginamic.png",
    logoWide: true,
  },
  {
    school: "KEYCE Informatique",
    degree: "Licence Génie Logiciel",
    period: "2024 à 2025",
    location: "Douala",
    detail: "Conception et modélisation logicielle, développement web et mobile, bases de données.",
    image: "/images/keyce.jpg",
    logo: "/logos/keyce.jpg",
  },
  {
    school: "IUT de Douala",
    degree: "DUT Génie Informatique",
    period: "2021 à 2023",
    location: "Douala",
    detail: "Fondamentaux de l'informatique : algorithmique, programmation, réseaux et systèmes.",
    image: "/images/iut-douala.jpg",
    logo: "/logos/iut-douala.jpg",
  },
];

/* ---------- Projets phares (sélection de dépôts GitHub) ---------- */
export type GitProject = {
  name: string;
  tagline: string;
  description: string;
  features: string[];
  role: string;
  /** Chaîne d'architecture affichée en schéma animé, de l'utilisateur vers les données */
  architecture: string[];
  stack: { label: string; items: string[] }[];
  repo: string;
  demo?: string;
  year: string;
  kind: "Full Stack" | "Mobile" | "DevOps";
};

export const gitProjects: GitProject[] = [
  {
    name: "DROPP",
    tagline: "Marketplace sociale pour les boutiques camerounaises",
    description:
      "Application mobile qui réunit vente en ligne et réseau social : les boutiques publient leurs produits, les clients commandent, discutent avec le vendeur et laissent un avis.",
    features: [
      "Comptes sécurisés (JWT, hachage Argon2, contrôle de robustesse des mots de passe)",
      "Catalogue, commandes, avis clients et messagerie en temps réel avec Socket.IO",
      "Notifications et tâches de fond confiées à un worker BullMQ, médias stockés sur Cloudflare R2",
    ],
    role: "Conception et développement de toute la partie serveur, en binôme",
    architecture: ["App Flutter", "API NestJS", "Redis et BullMQ", "PostgreSQL"],
    stack: [
      { label: "Backend", items: ["NestJS", "TypeScript", "Socket.IO", "BullMQ"] },
      { label: "Données", items: ["PostgreSQL", "Prisma", "Redis", "Cloudflare R2"] },
      { label: "Mobile", items: ["Flutter"] },
      { label: "Outillage", items: ["Turborepo", "pnpm", "Docker", "Swagger"] },
    ],
    repo: "https://github.com/fokamprince-del/DROPP",
    year: "2026",
    kind: "Mobile",
  },
  {
    name: "Les Secrets de Diani",
    tagline: "Traiteur, formations en ligne et boutique",
    description:
      "Plateforme complète d'une marque culinaire, en production : commandes traiteur, vente de formations et de kits, contenus éditoriaux et paiement en ligne.",
    features: [
      "Paiement Stripe, génération de documents PDF et optimisation des images avec Sharp",
      "Front Next.js branché sur un client typé généré depuis le contrat OpenAPI de l'API",
      "Tâches de fond BullMQ, journalisation Pino, suivi des erreurs Sentry et CI par application",
    ],
    role: "Développement full stack, du modèle de données au déploiement",
    architecture: ["Next.js", "API NestJS", "Redis et BullMQ", "PostgreSQL"],
    stack: [
      { label: "Frontend", items: ["Next.js", "React Query", "React Hook Form", "Zod"] },
      { label: "Backend", items: ["NestJS", "Prisma", "Stripe", "BullMQ"] },
      { label: "Données", items: ["PostgreSQL", "Redis", "Stockage S3"] },
      { label: "DevOps", items: ["GitHub Actions", "Sentry", "Pino"] },
    ],
    repo: "https://github.com/fokamprince-del/secret-diani",
    demo: "https://lessecretdediani.vercel.app",
    year: "2026",
    kind: "Full Stack",
  },
  {
    name: "Shelfio",
    tagline: "Gestion de bibliothèque, web et mobile",
    description:
      "Application de gestion d'une bibliothèque universitaire : catalogue, réservations, emprunts et retours, avec une version Android générée depuis l'application web.",
    features: [
      "Règles métier automatisées : disponibilité des livres, retards et calcul des pénalités",
      "Trois rôles (administrateur, bibliothécaire, étudiant) et API sécurisée par JWT",
      "Intégration continue GitHub Actions et build Android automatisé avec Capacitor",
    ],
    role: "Conception du MCD et MLD, architecture et développement complet",
    architecture: ["Next.js et Capacitor", "API Express", "Prisma", "PostgreSQL"],
    stack: [
      { label: "Frontend", items: ["Next.js", "React", "Capacitor"] },
      { label: "Backend", items: ["Express", "Prisma", "JWT", "Zod"] },
      { label: "Données", items: ["PostgreSQL"] },
      { label: "DevOps", items: ["Docker", "GitHub Actions", "Swagger"] },
    ],
    repo: "https://github.com/Fokam07/Gestion_de_books",
    demo: "https://gestion-de-books.vercel.app",
    year: "2026",
    kind: "Full Stack",
  },
  {
    name: "NovaCare",
    tagline: "Gestion de cabinet médical",
    description:
      "Plateforme de prise de rendez-vous en ligne et de gestion des dossiers patients, pensée d'abord pour la sécurité des données de santé.",
    features: [
      "Rendez-vous en ligne selon les disponibilités de chaque médecin",
      "Dossiers patients protégés : JWT en cookies, Helmet, validation Zod, contrôle d'accès par rôle",
      "Audit des endpoints, tests de sécurité par rôle et journalisation Winston",
    ],
    role: "Développement full stack et durcissement de la sécurité",
    architecture: ["React", "API Express", "Redis", "PostgreSQL"],
    stack: [
      { label: "Frontend", items: ["React", "React Router"] },
      { label: "Backend", items: ["Express", "JWT", "Zod", "Winston"] },
      { label: "Données", items: ["PostgreSQL", "Redis"] },
      { label: "DevOps", items: ["Docker", "Swagger"] },
    ],
    repo: "https://github.com/Fokam07/NovaCare",
    year: "2026",
    kind: "Full Stack",
  },
  {
    name: "CX-Guardian",
    tagline: "Supervision réseau en temps réel, ASECNA",
    description:
      "Outil de monitoring des équipements Memotec utilisés dans les communications aéronautiques, développé pendant mon stage à l'ASECNA.",
    features: [
      "Commandes Telnet automatisées et analyse des réponses (OK, attention, erreur)",
      "Contrôles planifiés toutes les 30 minutes avec APScheduler et historique en base",
      "Tableau de bord graphique, mode simulation hors ligne et authentification JWT",
    ],
    role: "Conception et développement complet, déploiement conteneurisé",
    architecture: ["Équipements Memotec", "Telnet", "API FastAPI", "MySQL"],
    stack: [
      { label: "Backend", items: ["Python", "FastAPI", "APScheduler", "JWT"] },
      { label: "Données", items: ["MySQL"] },
      { label: "Interface", items: ["React", "Chart.js"] },
      { label: "DevOps", items: ["Docker", "Linux", "WSL"] },
    ],
    repo: "https://github.com/Fokam07/memotec-supervision",
    year: "2025",
    kind: "DevOps",
  },
  {
    name: "GameCraft Map",
    tagline: "Carte interactive des métiers du jeu vidéo",
    description:
      "Graphe navigable qui relie les métiers du jeu vidéo, leurs compétences et leurs passerelles, alimenté par une API REST.",
    features: [
      "Graphe nodal interactif construit avec React Flow et animé avec Motion",
      "API REST NestJS documentée, données modélisées avec Prisma",
      "Base PostgreSQL initialisée par migrations et jeux de données",
    ],
    role: "Développement full stack",
    architecture: ["React Flow", "API NestJS", "Prisma", "PostgreSQL"],
    stack: [
      { label: "Frontend", items: ["React", "Vite", "React Flow", "Tailwind CSS"] },
      { label: "Backend", items: ["NestJS", "Prisma"] },
      { label: "Données", items: ["PostgreSQL"] },
    ],
    repo: "https://github.com/Fokam07/Gamegraft",
    year: "2026",
    kind: "Full Stack",
  },
];

/* ---------- Compétences ---------- */
export const skills = [
  { title: "Backend", items: ["NestJS", "Node.js", "Python, FastAPI", "Symfony", "Spring Boot"] },
  { title: "Frontend", items: ["React", "Next.js", "TypeScript", "Angular", "Tailwind CSS"] },
  { title: "DevOps et cloud", items: ["Docker", "GitHub Actions", "GitLab CI", "Jenkins", "Linux, Bash", "VPS OVH et Hostinger"] },
  { title: "Données et méthodes", items: ["PostgreSQL", "MySQL", "MongoDB", "Prisma", "UML, BPMN"] },
];
