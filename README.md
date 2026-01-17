# Keto Tracker 🥑

Application mobile iOS de suivi du régime cétogène développée avec React Native + Expo et Supabase.

## 🎯 Fonctionnalités

- **Compteur de jours en cétose** : Suivi du nombre de jours consécutifs avec informations quotidiennes
- **Pédagogie progressive** : Explications jour par jour de ce qui se passe dans le corps
- **Suivi du poids** : Saisie manuelle + graphique avec tendances (3j/7j)
- **Suivi d'hydratation** : Bouteille interactive avec objectifs quotidiens
- **Onboarding éducatif** : Introduction au régime keto avec disclaimers santé

## 🛠 Stack Technique

| Technologie | Usage |
|-------------|-------|
| Expo SDK 52 | Framework React Native |
| expo-router | Navigation file-based |
| Zustand | State management |
| Supabase | Auth + Base de données |
| expo-secure-store | Stockage JWT sécurisé (iOS Keychain) |
| React Native Reanimated | Animations fluides |
| Victory Native | Graphiques |

## 📦 Installation

```bash
# Cloner et installer
cd keto-tracker
npm install

# Configurer les variables d'environnement
cp .env.example .env
# Éditer .env avec vos credentials Supabase
```

## ⚙️ Configuration Supabase

### 1. Créer un projet Supabase

1. Aller sur [supabase.com](https://supabase.com)
2. Créer un nouveau projet
3. Récupérer l'URL et la clé anonyme

### 2. Variables d'environnement

Créer un fichier `.env` :

```env
EXPO_PUBLIC_SUPABASE_URL=https://votre-projet.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=votre-clé-anonyme
```

### 3. Exécuter les migrations

Dans l'éditeur SQL de Supabase, exécuter le fichier :
- `supabase/migrations/001_initial_schema.sql`

## 🚀 Lancement

```bash
# Développement
npm run ios

# Ou avec Expo Go
npx expo start
```

## 📁 Architecture

```
keto-tracker/
├── app/                    # Expo Router (écrans)
│   ├── (auth)/             # Login, Register
│   ├── (tabs)/             # Dashboard, Poids, Hydratation, Profil
│   └── onboarding/         # Onboarding 3 étapes
├── src/
│   ├── domain/             # Entités TypeScript
│   ├── services/           # Services Supabase
│   ├── stores/             # Zustand stores
│   └── ui/
│       ├── components/     # Composants réutilisables
│       └── theme/          # Design tokens
└── supabase/
    └── migrations/         # Schéma SQL
```

## 🔐 Sécurité

- **Auth** : Authentification email/password via Supabase Auth
- **RLS** : Row Level Security activé sur toutes les tables
- **Stockage sécurisé** : JWT stocké dans iOS Keychain via expo-secure-store
- **Validation** : Inputs validés côté client et serveur
- **RGPD** : Suppression de compte disponible

## 📱 Conformité App Store

### Privacy

- Disclaimers santé obligatoires (onboarding)
- Aucune promesse médicale
- Contenu informatif uniquement
- Suppression de compte fonctionnelle

### Data Usage

- Données stockées : poids, hydratation, jours keto
- Pas de collecte de données Apple Health
- Pas de partage avec des tiers

### Health Guidelines

> **⚠️ Cette application ne fournit pas de conseils médicaux.**
> 
> Le contenu est fourni à titre informatif et éducatif uniquement.
> Consultez un professionnel de santé avant de commencer un régime.

## 🎨 Design System

Palette inspirée de Swile :

| Couleur | Code | Usage |
|---------|------|-------|
| Primary | `#FF6B35` | Boutons, accents |
| Secondary | `#1A1A2E` | Textes, dark mode |
| Accent | `#00D9A5` | Succès, progression |
| Background | `#F8F9FA` / `#0F0F1A` | Light / Dark |

## 📄 Licence

Projet privé - Tous droits réservés
