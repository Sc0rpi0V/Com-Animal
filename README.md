# AnimalCom — site de communication animale (React + Firebase)

Site vitrine et espace membre pour une formatrice en communication animale : présentation de la discipline,
parcours d'exercices guidés, catalogue de formations avec panier, prise de rendez-vous, formulaire de contact
et compte utilisateur. Site bilingue **français / anglais**.

![Accueil](screenshots/accueil.png)

## Fonctionnalités

- **Découverte** : présentation de la communication animale et de la formatrice.
- **Exercices guidés** en 5 étapes (ancrage, ouverture du cœur, relaxation, connexion, échanges sensoriels).
- **10 modules de formation** détaillés, avec un catalogue et un **panier propre à chaque membre** (Firestore).
- **Espace membre** (Firebase Authentication) : inscription, connexion, profil, adresse, mot de passe, formations.
- **Prise de rendez-vous** via un calendrier.
- **Contact** : formulaire validé côté client et côté serveur, envoyé par un petit serveur Node (`server/`).
- **Traductions** FR/EN avec i18next ; un test vérifie que chaque texte utilisé existe dans les deux langues.

| Formations | Exercice guidé |
|---|---|
| ![Formations](screenshots/formations.png) | ![Exercice](screenshots/exercice-ancrage.png) |

| Contact | Connexion |
|---|---|
| ![Contact](screenshots/contact.png) | ![Connexion](screenshots/connexion.png) |

## Stack

| | |
|---|---|
| Front | React 18, React Router 7, i18next, Font Awesome, react-calendar |
| Build | Vite 7 |
| Données | Firebase Authentication + Cloud Firestore (règles dans `firestore.rules`) |
| E-mails | Node.js, Express 5, Nodemailer (`server/`) |
| Tests | Vitest, Testing Library |

## Installation

Prérequis : Node.js 20.19+ et un projet Firebase (Authentication e-mail/mot de passe + Firestore).

```bash
npm install
cp .env.example .env.local     # renseigner la configuration web Firebase
npm run dev                    # http://localhost:5173
```

Serveur d'e-mails (facultatif, pour le formulaire de contact) :

```bash
cd server
npm install
cp .env.example .env           # compte Gmail + mot de passe d'application
npm start                      # http://localhost:3001
```

Autres commandes :

```bash
npm test          # tests
npm run build     # build de production dans dist/
npm run preview   # sert le build localement
```

## Firestore

Les règles de sécurité sont versionnées dans `firestore.rules` : chaque membre ne lit et n'écrit que son profil
(`Users/{uid}`) et son panier (`Users/{uid}/cart`). Pour les publier :

```bash
firebase deploy --only firestore:rules
```

## Déploiement

- **GitHub Pages** (gratuit) : `npm run deploy` compile le site avec la configuration de `.env.local` et le publie
  sur la branche `gh-pages`, servie sur <https://sc0rpi0v.github.io/Com-Animal/>. Ajouter `sc0rpi0v.github.io`
  aux domaines autorisés de Firebase Authentication pour que la connexion fonctionne en ligne.
- **Front** : Netlify (`netlify.toml`, `public/_redirects`) ou Vercel (`vercel.json`) ; définir les variables
  `VITE_FIREBASE_*` et `VITE_MAIL_API_URL` dans l'interface de l'hébergeur.
- **Serveur d'e-mails** : n'importe quel hébergeur Node (Render, Railway, Fly.io…), avec les variables de
  `server/.env.example` et `CORS_ORIGIN` = l'URL du site.

## Structure

```
src/
  components/     sections du site (formations, exercices, compte, panier, contact…)
  views/          pages
  cart.js         accès au panier Firestore de l'utilisateur
  firebase.js     initialisation Firebase (variables d'environnement)
  i18n.jsx        traductions FR / EN
  __tests__/      tests Vitest
server/           serveur d'envoi des messages de contact
firestore.rules   règles de sécurité Firestore
```
