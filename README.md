# Google Analytics Dashboard — JavaScript / Chart.js

Dashboard d'analytics développé durant mon stage chez ALEOS (BTS SIO SLAM — 2026).

## Présentation

Interface visuelle qui récupère et affiche les données Google Analytics d'un site web via l'API Google. Permet de visualiser les performances d'un site en temps réel avec des graphiques interactifs.

## Fonctionnalités

- Connexion via compte Google (OAuth2)
- Affichage de l'évolution de l'audience (sessions)
- Pages les plus consultées
- Trafic par canal
- Taux d'engagement
- Filtres par période (année, dates personnalisées)
- Export PDF du rapport
- Design responsive Glassmorphism

## Stack technique

| Technologie | Usage |
|-------------|-------|
| HTML5 | Structure |
| CSS3 | Style, variables, Glassmorphism |
| JavaScript | Logique, appels API |
| Chart.js | Graphiques interactifs |
| API Google Analytics | Données analytics |

## Structure du projet

```
google-analytics-dashboard/
├── index.html      ← Page principale
├── dashboard.js    ← Logique et appels API
├── script.js       ← Initialisation
└── style.css       ← Styles et thème
```

## Installation

### Prérequis
- Un compte Google avec Google Analytics configuré
- Un projet Google Cloud avec l'API Analytics activée

### Lancement
Ouvrir `index.html` directement dans le navigateur ou via un serveur local.

```bash
# Avec Live Server VS Code
# Clic droit sur index.html → Open with Live Server
```

### Configuration API Google
1. Créer un projet sur [Google Cloud Console](https://console.cloud.google.com)
2. Activer l'API Google Analytics Data
3. Créer des identifiants OAuth2
4. Ajouter l'URL de l'application dans les origines autorisées

## Métriques affichées

| Métrique | Description |
|----------|-------------|
| Utilisateurs | Nombre total d'utilisateurs |
| Conversions | Nombre de conversions |
| Engagement | Taux d'engagement en % |
| Sessions | Évolution des sessions dans le temps |

## Difficultés rencontrées

- Gestion du responsive avec Chart.js (hauteurs fixes nécessaires)
- Validation OAuth2 Google (application en phase de test)
- Contraste des textes avec le design Glassmorphism

## Auteur

**Krou Eric-Donald Akpangni**
BTS SIO SLAM — Lycée Carcouet, Nantes
Stage ALEOS — 2026
