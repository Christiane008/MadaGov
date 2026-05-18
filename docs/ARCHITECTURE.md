# Dossier d'architecture

Ce document présente l’architecture du prototype, le modèle de données, et les choix techniques retenus en lien avec les contraintes (réseau, énergie, accessibilité).

---

## 1) Architecture globale

### 1.1 Schéma high-level

- **Frontend (React + Vite)** : SPA légère, rendu client, UI accessible.
- **Backend (Supabase)** : Authentification, base Postgres, stockage, notifications.
- **API (Supabase)** : Requêtes SQL via client JS depuis le frontend, logique métier embarquée côté client/edge.

> Cette architecture monolithe (client + BaaS) limite la surface d’attaque, réduit les coûts d’infrastructure, et convient aux environnements à connectivité intermittente (déconnexion/reconnexion automatique).

### 1.2 Déploiement

- **Frontend** : hébergement statique (Netlify, Vercel, Firebase Hosting, Supabase Hosting).
- **Base** : Supabase Postgres géré (auth, stockage, fonction edge) ou déploiement Docker/Postgres en local.

### 1.3 Contraintes traduites en choix techniques

- **Faible débit** : minimiser les requêtes (batch, pagination, cache local). Utiliser `supabase.from(...).select(...).range(...)` pour charger en pages.
- **Coupures d’énergie / intermittence** : tolérance via stockage local (IndexedDB/LocalStorage) et synchronisation au reconnect.
- **Accessibilité** : composants UI conformes WCAG (contraste, navigation clavier, labels ARIA).
- **Multilingue** : structure de contenu FR/MG dans le code (fichiers de traduction ou constantes), possibilité d’ajouter un fichier JSON de traduction.

---

## 2) Modèle de données (schéma)

### 2.1 Principales entités

- **profiles** : informations utilisateur.
- **services** : catalogue de services publics.
- **applications** : demandes utilisateur.
- **notifications** : messages envoyés aux utilisateurs.
- **admin_roles** : rôle admin.

### 2.2 Schéma simplifié (UML de classes)

- `Profile` (id, full_name, national_id, phone, address, region, ...)
- `Service` (id, slug, title, description, category, processing_days, fee, ...)
- `Application` (id, service_id, user_id, status, reference_number, submitted_at, updated_at, form_data, ...)
- `Notification` (id, user_id, title, message, type, is_read, created_at)
- `AdminRole` (id, user_id, role, created_at)

### 2.3 Diagramme de déploiement

- **Client Web** → (HTTPS) → **Supabase (Postgres + Auth + Storage)**
- (optionnel) **Worker / script** pour générer/ingérer jeux de données en mode local

---

## 3) Use Cases / Séquences (simplifiés)

### 3.1 Authentification & profil
1. L’utilisateur se connecte (Supabase Auth).
2. `useAuth` charge le profil (`profiles`)
3. En cas de déconnexion, le client retente la connexion ou redirige.

### 3.2 Soumission d’une demande
1. L’utilisateur sélectionne un service.
2. Il remplit un formulaire.
3. `useApplications` envoie la demande à `applications` (Supabase).
4. Le backend (Supabase) enregistre la demande et déclenche éventuellement une notification.

### 3.3 Tableaux de bord admin
1. L’admin se connecte.
2. `useAdminApplications` récupère la liste triée des demandes.
3. L’admin modifie le statut → `updateStatus()` met à jour le DB + génère une notification.

---

## 4) Justification des choix techniques

### 4.1 Architecture monolithe (client + BaaS)
- **Simplicité** : réduit le besoin d’instances serveur.
- **Coût** : faible, adapté aux budgets limités.
- **Scalabilité** : Supabase gère la montée en charge.

### 4.2 Modèle de données normalisé / indexé
- Les tables sont conçues pour faciliter les requêtes (filtrage par `status`, tri par `submitted_at`).
- Indices recommandés : `applications (user_id, status, submitted_at)`.

### 4.3 Algorithmes intégrés
- **Recherche textuelle (trie/KMP)** pour accélérer la recherche locale (requis par le cahier des charges).
- **Structures avancées** (tas, UF, graphes) sont décrites dans le dossier algorithmique et peuvent être implémentées dans `src/lib/`.

---

## 5) Ajouts recommandés pour répondre strictement aux exigences

- **Module algorithmique** (ex : `src/lib/algorithms.ts`) implémentant :
  - Dijkstra / A* pour choix du service le plus proche.
  - Trie + KMP pour recherche de services.
  - Fenwick tree pour requêtes statistiques temporelles.
- **Engine de simulation** pour contraintes réseau : script `scripts/simulate-network.js` (latence/bande passante).

---

> Note : ce dossier est conçu comme un socle pour expliquer la structure actuelle et orienter les extensions nécessaires pour satisfaire toutes les contraintes du brief.