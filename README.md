# Personal Finance Manager

## Description

Personal Finance Manager est une application web de gestion financière personnelle développée en HTML, CSS et JavaScript Vanilla.

L’objectif du projet est d’aider un utilisateur à :

- gérer son budget mensuel,
- suivre ses revenus et dépenses,
- planifier ses charges récurrentes,
- suivre ses objectifs d’épargne,
- analyser son historique de transactions.

Toutes les données sont stockées localement dans le navigateur grâce à `localStorage`.

Le projet fonctionne entièrement côté client, sans backend ni base de données.

---

# Fonctionnalités principales

## Dashboard

Le tableau de bord permet de visualiser rapidement :

- le total des revenus,
- le total des dépenses,
- le solde actuel,
- le nombre total de transactions,
- un graphique circulaire représentant les dépenses par catégorie.

---

## Budget mensuel

Cette section permet :

- d’ajouter une transaction,
- de modifier une transaction,
- de supprimer une transaction,
- de classer chaque transaction par catégorie et sous-catégorie.

Deux types de transactions existent :

- revenu,
- dépense.

---

## Dépenses à venir

Cette vue permet de gérer les charges récurrentes :

- loyer,
- abonnements,
- crédits,
- factures,
- autres dépenses planifiées.

Chaque charge peut contenir :

- un nom,
- un montant,
- une catégorie,
- une fréquence,
- une date.

---

## Objectifs d’épargne

L’utilisateur peut :

- créer un objectif,
- définir un montant cible,
- ajouter des dépôts,
- suivre la progression.

Une barre de progression affiche automatiquement le pourcentage atteint.

---

## Historique

L’historique regroupe toutes les transactions enregistrées.

Des filtres permettent de rechercher les transactions selon :

- la catégorie,
- le type,
- la période,
- les dates.

---

## Paramètres

La page Paramètres permet :

- d’ajouter des catégories,
- d’ajouter des sous-catégories,
- de personnaliser les couleurs,
- de gérer certaines préférences.

---

# Technologies utilisées

| Technologie | Utilisation |
|---|---|
| HTML5 | Structure des pages |
| CSS3 | Design et responsive |
| JavaScript Vanilla | Logique de l’application |
| localStorage | Sauvegarde locale |
| Canvas API | Graphiques dashboard |

---

# Architecture du projet

```bash
project/
│
├── index.html
│
├── CSS/
│   ├── variables.css
│   ├── layout.css
│   └── main.css
│
├── All_Js/
│   ├── app.js
│   ├── storage.js
│   │
│   └── modules/
│       ├── dashboard.js
│       ├── budget.js
│       ├── upcoming.js
│       ├── goals.js
│       ├── history.js
│       └── settings.js
│
└── docs/
    └── limits.md
```

---

# Stockage des données

Les données sont sauvegardées dans le navigateur avec `localStorage`.

## Clés utilisées

### Transactions

```js
pfm_transactions
```

### Catégories

```js
pfm_categories
```

### Dépenses à venir

```js
pfm_upcoming
```

### Objectifs d’épargne

```js
pfm_goals
```

### Paramètres

```js
pfm_settings
```

---

# Installation du projet

## 1. Cloner le repository

```bash
git clone https://github.com/VOTRE-USERNAME/personal-finance-manager.git
```

---

## 2. Ouvrir le projet

Ouvrir le dossier avec VS Code.

---

## 3. Lancer un serveur local

Le projet utilise les modules JavaScript ES6.

Il faut donc utiliser :

- Live Server (VS Code)
- ou un serveur local.

---

## 4. Ouvrir dans le navigateur

Exemple :

```text
http://127.0.0.1:5500
```

---

# Navigation dans l’application

L’application est une SPA (Single Page Application).

Toutes les vues sont chargées dynamiquement dans :

```html
<main id="view"></main>
```

Le routage est géré dans :

```js
app.js
```

---

# Design et thème

Le projet utilise un thème moderne inspiré des interfaces fintech.

Couleurs principales :

- Violet foncé
- Bleu nuit
- Accent rose/violet
- Cartes sombres
- Interface minimaliste

Le design utilise :

- CSS Grid,
- Flexbox,
- Variables CSS,
- SVG pour les icônes,
- Canvas API pour les graphiques.

---

# Fonctionnement général

## Ajout d’une transaction

Lorsqu’un utilisateur ajoute une transaction :

1. les données sont récupérées depuis le formulaire,
2. un objet transaction est créé,
3. les données sont sauvegardées dans `localStorage`,
4. l’interface se met à jour automatiquement.

---

## Dashboard

Le dashboard :

- récupère toutes les transactions,
- calcule les revenus,
- calcule les dépenses,
- calcule le solde,
- dessine un graphique avec Canvas API.

---

## Objectifs

Chaque objectif contient :

- un montant cible,
- un montant sauvegardé,
- une liste de dépôts,
- un statut.

La progression est calculée automatiquement.

---

# Difficultés rencontrées

Durant le développement, plusieurs difficultés ont été rencontrées :

- gestion des modules ES6,
- organisation du code,
- manipulation du DOM,
- stockage localStorage,
- synchronisation des vues,
- gestion des événements,
- dessin du graphique Canvas.

---

# Améliorations futures

Améliorations possibles :

- authentification utilisateur,
- synchronisation cloud,
- mode sombre / clair,
- export PDF,
- notifications,
- graphiques avancés,
- responsive mobile complet,
- backend Node.js,
- base de données.

---

# Déploiement

Le projet peut être déployé facilement sur :

- Netlify,
- Vercel.

Aucune dépendance npm n’est nécessaire.

---

# Auteur

Projet réalisé par :

Nom :Randriamamonjisoa Radoniaina Voahary

Université : UAZ

Filière : Génie Logiciel / Informatiq

---

# Licence

Projet académique réalisé dans un cadre éducatif.