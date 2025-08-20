# Frontend Plateforme Mathématique - Version MySQL

Ce frontend Next.js a été adapté pour fonctionner avec le backend MySQL au lieu de SQLite local.

## Changements principaux

### Architecture
- **Avant**: Base de données SQLite locale intégrée
- **Après**: Communication avec backend MySQL via API REST
- **Client API**: Nouveau système de communication avec le backend

### Nouveaux fichiers
- `lib/api.js` - Client API pour communiquer avec le backend MySQL
- `lib/auth.js` - Gestionnaire d'authentification adapté
- `lib/hooks.js` - Hooks React pour l'authentification et les API
- `.env.local.example` - Configuration d'exemple

### APIs adaptées
- `app/api/auth/login/route.js` - Connexion via backend MySQL
- `app/api/auth/register/route.js` - Inscription via backend MySQL
- `app/api/users/results/route.js` - Résultats via backend MySQL
- `app/api/exercises/route.js` - Exercices via backend MySQL

### Fonctionnalités
- ✅ Authentification complète (connexion/inscription)
- ✅ Gestion des résultats de jeux
- ✅ Création et récupération d'exercices
- ✅ Sessions de jeu
- ✅ Tableaux de bord pour tous les rôles
- ✅ Système de hooks React pour les API

## Installation

1. Installer les dépendances:
```bash
npm install
```

2. Configurer l'environnement:
```bash
cp .env.local.example .env.local
# Éditer .env.local avec l'URL de votre backend
```

3. Démarrer le serveur de développement:
```bash
npm run dev
```

4. Construire pour la production:
```bash
npm run build
npm start
```

## Configuration

### Variables d'environnement (.env.local)
- `NEXT_PUBLIC_API_URL` - URL publique du backend (pour le client)
- `API_BASE_URL` - URL du backend (pour les API routes)
- `NEXTAUTH_SECRET` - Secret pour NextAuth (si utilisé)
- `NEXTAUTH_URL` - URL du frontend

### Backend requis
Ce frontend nécessite le backend MySQL adapté qui doit être démarré sur le port 5000 (par défaut).

## Utilisation

### Authentification
```javascript
import { useAuth } from '@/lib/hooks';

function MyComponent() {
  const { user, login, logout, isAuthenticated } = useAuth();
  
  // Utiliser les méthodes d'authentification
}
```

### Résultats
```javascript
import { useResults } from '@/lib/hooks';

function GameComponent() {
  const { saveResult, fetchResults } = useResults();
  
  // Sauvegarder un résultat
  await saveResult({
    studentId: user.id,
    gameType: 'addition',
    score: 85,
    maxScore: 100
  });
}
```

### Exercices
```javascript
import { useExercises } from '@/lib/hooks';

function ExerciseComponent() {
  const { exercises, createExercise, fetchExercises } = useExercises();
  
  // Récupérer les exercices
  await fetchExercises({ grade: '5eme' });
}
```

## Compatibilité

### Noms des champs
Le système adapte automatiquement les noms de champs entre les deux formats:
- `firstName` ↔ `first_name`
- `lastName` ↔ `last_name`
- `teacherId` ↔ `teacher_id`
- `gameType` ↔ `game_type`
- etc.

### Rôles utilisateur
- `student` - Étudiant
- `teacher` - Professeur
- `parent` - Parent
- `admin` - Administrateur

## API Endpoints

Le frontend communique avec ces endpoints du backend:

### Authentification
- `POST /api/auth/register` - Inscription
- `POST /api/auth/login` - Connexion
- `GET /api/auth/profile` - Profil utilisateur

### Résultats
- `POST /api/results` - Sauvegarder un résultat
- `GET /api/results` - Récupérer les résultats

### Exercices
- `POST /api/exercises` - Créer un exercice
- `GET /api/exercises` - Lister les exercices
- `GET /api/exercises/:id` - Détails d'un exercice

### Sessions
- `POST /api/sessions/start` - Démarrer une session
- `POST /api/sessions/stop` - Arrêter une session

### Professeurs
- `GET /api/teacher/students-results` - Résultats des étudiants
- `GET /api/teacher/leaderboard` - Classement
- `GET /api/teacher/courses` - Cours du professeur

### Parents
- `GET /api/parent/children` - Enfants et leurs résultats

## Structure des composants

Les composants existants continuent de fonctionner avec les nouvelles APIs:
- `dashboard.tsx` - Tableau de bord étudiant
- `teacher-dashboard.tsx` - Tableau de bord professeur
- `parent-dashboard.tsx` - Tableau de bord parent
- `admin-dashboard.tsx` - Tableau de bord administrateur
- `games/` - Tous les jeux mathématiques

## Support

Ce frontend est entièrement compatible avec le backend MySQL adapté et maintient toutes les fonctionnalités existantes.

