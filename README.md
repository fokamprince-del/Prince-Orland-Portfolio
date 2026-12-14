# Prince Orland Fokam · Portfolio

Portfolio de développeur Full Stack & DevOps, en recherche d'alternance (1 semaine de cours, 3 semaines en entreprise) à Montpellier, Paris, Toulouse ou en télétravail.

## Stack

- **Next.js 16** (App Router, pages statiques), **React 19**, **TypeScript**
- **Tailwind CSS 4**, **Motion** pour les animations, **Lenis** pour le défilement fluide
- **GitHub Actions** : vérification des types, build et image Docker à chaque push
- **Vercel** : déploiement continu · **Docker** : image autonome (`output: "standalone"`)

## Lancer en local

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run build
```

Avec Docker :

```bash
docker build -t portfolio .
docker run -p 3000:3000 portfolio
```

## Contenu

Tout le contenu (expériences, projets, sites clients, carnet de route) est centralisé dans [`lib/data.ts`](lib/data.ts).
