# AsosTech

Site vitrine responsive d’AsosTech, réalisé avec React, JavaScript, Vite et CSS. Il présente les services, l’approche et des concepts de démonstration de l’entreprise.

## Fonctionnalités

- Navigation adaptée aux ordinateurs, tablettes et mobiles.
- Thèmes clair et sombre, avec préférence mémorisée dans le navigateur.
- Animations de défilement et interactions respectant `prefers-reduced-motion`.
- Section de réalisations explicitement présentées comme des projets de démonstration.
- Formulaire de contact relié à Formspree, avec validation, état d’envoi et retours de succès ou d’erreur.

## Prérequis

- Node.js compatible avec la version de Vite du projet.
- npm.

## Installation et lancement

À la racine du projet :

```bash
npm install
npm run dev
```

Vite affiche dans le terminal l’adresse locale à ouvrir dans le navigateur.

## Commandes disponibles

| Commande | Description |
| --- | --- |
| `npm run dev` | Lance le serveur de développement Vite. |
| `npm run lint` | Vérifie le code avec ESLint. |
| `npm run build` | Génère la version de production dans `dist/`. |
| `npm run preview` | Sert localement le contenu déjà généré dans `dist/`. |

Pour prévisualiser une version de production :

```bash
npm run build
npm run preview
```

## Formulaire de contact

Le formulaire envoie les champs `name`, `email`, `subject` et `message` à l’endpoint Formspree configuré dans `src/sections/Contact.jsx`. Aucune clé secrète ni backend propre au projet n’est nécessaire.

Les champs sont validés dans le navigateur. Pendant l’envoi, le bouton est désactivé ; le formulaire n’est réinitialisé qu’après une réponse de succès de Formspree. Les erreurs de validation, de réseau ou du service sont affichées à l’utilisateur.

Pour vérifier la réception réelle, soumettez un message depuis le site et consultez les soumissions ainsi que les notifications configurées dans le tableau de bord Formspree. Les tests locaux ou simulés ne confirment pas la réception d’un e-mail.

## Structure du projet

```text
public/             Logos et ressources publiques
src/
  components/       Navigation, pied de page et composants partagés
  sections/         Sections de la page, dont le formulaire de contact
  assets/           Ressources importées par l’application
  App.jsx           Assemblage de la page et gestion du thème
  App.css           Styles des sections et interactions
  index.css         Styles globaux et variables de thème
```
