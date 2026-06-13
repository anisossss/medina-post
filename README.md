# Médina Post

Magazine culturel tunisien francophone — « murs d'ocre, encre vive ». Site éditorial chaleureux (sable / terre / olive, Fraunces + Nunito Sans, frises zellige en CSS pur) du réseau Tunisia News Platform.

Next.js 16 (App Router) · Tailwind CSS v4 · port **3003**.

## Démarrage

```bash
npm install
npm run dev   # http://localhost:3003
```

Le backend (`http://localhost:4000`) doit être lancé et alimenté (`npm run seed` côté backend) pour afficher des articles ; sans lui, le site affiche un état vide soigné.

## Variables d'environnement (`.env.local`)

| Clé | Description |
| --- | --- |
| `NEXT_PUBLIC_API_URL` | URL du backend Express (`http://localhost:4000`) |
| `NEXT_PUBLIC_SITE_SLUG` | Slug du site côté backend (`medina-post`) |
| `NEXT_PUBLIC_SITE_URL` | URL publique du site (`http://localhost:3003`) |
| `NEXT_PUBLIC_ADSENSE_CLIENT` | Identifiant client AdSense (vide = placeholders) |
| `NEXT_PUBLIC_ADSENSE_SLOT_TOP` | Slot natif inséré entre les dossiers de la une |
| `NEXT_PUBLIC_ADSENSE_SLOT_INARTICLE` | Slot de fin d'article |
| `NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR` | Réservé (non utilisé sur ce site) |
