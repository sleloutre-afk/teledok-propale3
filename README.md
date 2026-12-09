# Teledok — site internet

Site institutionnel de Teledok (https://teledok.fr), multi-pages, en français uniquement.
Next.js 15 / React 19 / TypeScript, avec un back-office Payload CMS 3 pour les publications de la page
« Recherche & publications ». Hébergé chez Clever Cloud (serveurs en France).

## Lancer le site en local

Prérequis : Node.js 20 ou plus récent.

```bash
cp .env.example .env   # renseigner PAYLOAD_SECRET (openssl rand -hex 32)
npm install
npm run seed           # première fois : crée la base locale SQLite et des publications provisoires
npm run dev
```

Le site tourne sur **http://localhost:3087**, le back-office sur **http://localhost:3087/BO** (le premier
compte créé sur l'écran d'accueil du BO est super administrateur).

En local, aucun service externe n'est nécessaire : base SQLite (`payload.db`), fichiers du BO dans `./media`,
e-mails des formulaires écrits dans la console du serveur, captcha désactivé.

`npm run build && npm start` sert la version de production ; la base doit exister (`npm run seed`) avant
la compilation, les pages étant pré-rendues avec les contenus du BO.

## Organisation du code

| Dossier | Contenu |
| --- | --- |
| `src/app/(site)` | Les pages du site (accueil, Qui sommes-nous, Notre méthode, Recherche & publications, Réalisations, Médecins, Partenaires, Contact, pages légales) et la page 404. Chaque page pose son habillage avec `PageShell`. |
| `src/components` | En-tête, pied de page, icônes, formulaires (`SiteForm`, `CandidatureForm`, `ContactForm`), filtre des travaux (`Travaux`), bandeau cookies. |
| `src/components/SiteBehaviors.tsx` | Le JavaScript du site : en-tête au défilement, menu des écrans étroits, apparition au défilement, compteurs, étapes de la méthode, araignée des valeurs, vidéo d'ouverture. |
| `src/styles/site.css` | Palette (variables CSS), composants, puis styles de chaque page sous sa classe `.pg-…`. |
| `src/data` | Contenus éditoriaux en dur : réalisations, textes des six valeurs, histoire, praticiens, thèmes des publications, icônes et pictos. |
| `src/lib/site.ts` | Adresses des pages, navigation, coordonnées, vidéo d'ouverture. |
| `src/collections`, `src/payload.config.ts` | Le back-office. |
| `src/lib/content.ts` | Lecture des contenus par les pages. |
| `src/lib/forms.ts`, `src/lib/formEndpoint.ts`, `src/lib/email.ts` | Formulaires : règles de validation (communes au navigateur et au serveur), réception, notification par e-mail. |
| `src/app/api/candidature`, `src/app/api/contact` | Points d'entrée des deux formulaires. |
| `src/middleware.ts` | Adresse officielle, captcha devant le BO, en-têtes de non-indexation hors domaine officiel. |
| `src/migrations` | Schéma PostgreSQL de production (migrations versionnées). |
| `scripts/seed.ts` | Publications provisoires pour la base locale. Idempotent. |

Seules les publications passent par le back-office. Les autres contenus (textes des pages, réalisations,
valeurs, coordonnées, photographies dans `public/photos`) se modifient dans le code.

## Back-office (`/BO`)

- **Recherche & publications** : titre, type, thème, date, auteurs, PDF. Le thème fixe le picto et le
  filtre de la carte. Deux cases mettent une publication en avant sur l'accueil et sur la page Médecins.
  L'ordre d'affichage est celui de la liste (glisser-déposer). Brouillon ou publication immédiate ; une
  fiche publiée apparaît sur le site dès l'enregistrement.
- **Bibliothèque** : les fichiers envoyés depuis les fiches (PDF, images).
- **Utilisateurs** (super administrateurs seulement) : deux rôles, Super administrateur et Éditeur.
  Création de compte sur invitation par e-mail (lien à usage unique valable 1 heure), mot de passe de
  10 caractères avec majuscule, chiffre et caractère spécial, verrouillage 10 minutes après 10 échecs.
- **Captcha** : Cloudflare Turnstile devant `/BO` (page `/bo-verify`) si les deux clés sont renseignées.

## Formulaires

Candidature médecin (Nom, Prénom, E-mail, Téléphone, RPPS à 11 chiffres) et contact (Organisation, Type
de structure, Nom, Fonction, E-mail, Téléphone, Message). Validation dans le navigateur et sur le
serveur, case RGPD, captcha Turnstile, champ piège anti-spam, 5 envois au plus par adresse IP et par
tranche de 10 minutes, message de confirmation. Chaque demande est transmise par e-mail via Resend
(`RESEND_API_KEY`, `EMAIL_FROM`) à `CANDIDATURES_EMAIL` ou `CONTACT_EMAIL` ; elle n'est pas conservée
par le site. Sans clé ou sans destinataire : en local, le message s'affiche dans la console du serveur ;
en production, le formulaire signale un échec d'envoi.

## Mesure d'audience et cookies

Google Analytics 4 (`GA_MEASUREMENT_ID`) n'est chargé qu'après acceptation dans le bandeau cookies
(`src/components/CookieBanner.tsx`, `AnalyticsScripts.tsx`). Sans identifiant : ni bandeau, ni mesure.
L'identifiant étant lu à la compilation, le changer demande une recompilation.

## Vidéo d'ouverture

L'accueil lit en boucle `public/videos/hero.mp4`, avec `hero.jpg` comme image d'attente (chemins dans
`HERO_VIDEO`, `src/lib/site.ts`) : H.264 720p allégé, sans son. Pour la remplacer (puis incrémenter `?v=`
dans `HERO_VIDEO`, les navigateurs gardant l'ancien fichier en cache) :

```bash
ffmpeg -i source.mp4 -an -c:v libx264 -preset slow -crf 25 -pix_fmt yuv420p -movflags +faststart public/videos/hero.mp4
ffmpeg -i public/videos/hero.mp4 -frames:v 1 -q:v 5 public/videos/hero.jpg
```

La lecture est lancée par le script du site (pas d'`autoplay`) : elle n'a pas lieu si le visiteur a demandé
moins d'animations, et un bouton lecture / pause reste disponible.

## Production

Toutes les variables sont décrites dans `.env.example`. Dispositif actuel chez Clever Cloud : application
Node.js, add-on PostgreSQL, add-on Cellar (bucket S3 pour les fichiers du BO). Tout hébergeur capable de
faire tourner Next.js avec PostgreSQL et un stockage compatible S3 convient.

- **Déploiement** : chaque déploiement applique les migrations puis compile le site — chez Clever Cloud,
  variable `CC_POST_BUILD_HOOK="npx payload migrate && npm run build"`.
- **Schéma de la base** : toute modification des collections demande une migration —
  `npx payload migrate:create <nom>` avec `DATABASE_URI` pointant sur une base PostgreSQL, puis
  versionner `src/migrations`.
- **Nouvelle base** : `npx payload migrate` crée les tables puis, par la migration
  `20261102_130000_publications_initiales`, charge les publications avec leurs PDF (`src/migrations/files`)
  et crée le bucket S3 s'il n'existe pas. Ne pas lancer `npm run seed` en production : ce script ajoute
  les fiches provisoires des maquettes, utiles seulement en local.
- **Stockage** : avec l'add-on Cellar, seul `S3_BUCKET` est à définir (hôte et clés lus dans
  `CELLAR_ADDON_*`) ; pour un autre fournisseur S3, renseigner les variables `S3_*`.
- **Adresses** : l'adresse officielle est celle de `NEXT_PUBLIC_SITE_URL` (`https://teledok.fr`). Les autres
  domaines déclarés sur l'application (dont `www.teledok.fr`) y sont redirigés ; sous l'adresse technique
  `*.cleverapps.io`, le site reste consultable mais interdit son indexation (`robots.txt` et en-tête
  `X-Robots-Tag`).
