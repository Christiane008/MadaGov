# Algorithmes utilisés dans le projet

Ce document recense les principales **logiques et algorithmes** implémentés dans le projet Madagascar Numérique 2035.

---

## 1) Statut & métadonnées de statut

Fichier : `src/types/index.ts`

- `STATUS_META` est un objet de référence utilisé pour afficher le libellé, la couleur et le fond associés à chaque statut d'une demande.
- Il s'agit d'un simple `Record<Application['status'], { label; color; bg }>`.

```ts
export const STATUS_META: Record<Application['status'], { label: string; color: string; bg: string }> = {
  pending: { label: 'En attente', ... },
  under_review: { label: 'En révision', ... },
  approved: { label: 'Approuvée', ... },
  completed: { label: 'Complétée', ... },
  rejected: { label: 'Rejetée', ... },
};
```

Cette structure est utilisée partout (liste de demandes, dashboard, suivi, admin, etc.) pour afficher dynamiquement l’état d’une demande.

---

## 2) Filtrage + recherche (listes de demandes, services, citoyens)

### ApplicationsPage (filtre par statut + recherche texte)
- Filtre par statut choisi (`statusFilter`) et par recherche texte (`search`).
- Recherche sur `reference_number` et `service.title_fr/service.title`.

```ts
const filtered = applications.filter(app => {
  const matchStatus = statusFilter === 'all' || app.status === statusFilter;
  const q = search.toLowerCase();
  const matchSearch = !q
    || app.reference_number.toLowerCase().includes(q)
    || (app.service?.title_fr || app.service?.title || '').toLowerCase().includes(q);
  return matchStatus && matchSearch;
});
```

### TrackingPage (filtre par référence + service)
- Même principe : recherche insensible à la casse sur `reference_number` + `service.title_fr`.

### ServicesPage (filtre par nom de service)
- Recherche texte sur `service.title_fr` et `service.title`.

### AdminCitizens (filtre par statut de compte vérifié)
- Filtre booléen sur `is_verified`.

---

## 3) Calculs de statistiques / compteurs

### Dashboard / AdminDashboard
- Comptage des demandes par statut (ex : `pending`, `under_review`, `approved`, `completed`, `rejected`).
- Calcul du nombre de demandes soumises aujourd’hui (filtre `submitted_at` comparé à `new Date().toDateString()`).

Exemple :
```ts
const pending = applications.filter(a => a.status === 'pending').length;
```

### Notifications
- Calcul du nombre de notifications non lues :
```ts
const unread = notifications.filter(n => !n.is_read).length;
```

### Profil utilisateur (complétude)
- Calcul du pourcentage de complétude du profil :
  - On définit une liste de champs avec `done: boolean`
  - On divise le nombre de champs complétés par le nombre total
  - Puis on arrondit

```ts
const completionPct = Math.round((completionFields.filter(f => f.done).length / completionFields.length) * 100);
```

---

## 4) Suivi d’avancement d’une demande (Tracking)

### Conversion statut → position dans la barre de progression
- La fonction `getStepIndex(status)` renvoie l’indice de l’étape à partir de l’ordre défini dans `STATUS_STEPS`.
- Si le statut est `rejected`, on renvoie `-1` (barre d’avancement non applicable).

```ts
const STATUS_STEPS: Application['status'][] = ['pending', 'under_review', 'approved', 'completed'];

function getStepIndex(status: Application['status']) {
  if (status === 'rejected') return -1;
  return STATUS_STEPS.indexOf(status);
}
```

---

## 5) Formatage de dates

- La fonction `formatDate()` convertit une date ISO en chaîne formatée FR (jour/mois/année). Utilisée dans `ApplicationsPage`.

```ts
function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('fr-FR', {
    day: '2-digit', month: 'short', year: 'numeric'
  });
}
```

---

## 6) Notifications basées sur changement de statut (admin)

Fichier : `src/hooks/useAdmin.ts`

- Lorsqu’un administrateur met à jour le statut d’une demande, le hook construit un message basé sur le statut.
- Ce mapping (`notifMap`) associe un titre, un message formaté et un `type` (info/success/error).

```ts
const notifMap: Record<string, { title: string; message: string; type: string }> = {
  under_review: { title: "Dossier en cours d'examen", message: `...`, type: 'info' },
  approved: { title: 'Demande approuvée', message: `...`, type: 'success' },
  completed: { title: 'Demande complétée', message: `...`, type: 'success' },
  rejected: { title: 'Demande rejetée', message: `...`, type: 'error' },
};
```

- Après la mise à jour, la notification est insérée dans Supabase si une entrée existe dans `notifMap`.

---

## 7) Synchronisation d’authentification (Supabase)

Fichier : `src/hooks/useAuth.ts`

- Initialisation : lecture de la session active (`supabase.auth.getSession()`).
- Écoute des changements d’état de connexion via `supabase.auth.onAuthStateChange`.
- Chargement du profil utilisateur à chaque nouvelle connexion.

---

## 8) Tri et ordonnancement serveur (Supabase)

Les hooks chargent des listes ordonnées via Supabase :
- `order('submitted_at', { ascending: false })` pour les demandes.
- `order('created_at', { ascending: false })` pour les citoyens.
- `order('category, title_fr')` pour les services.

---

## 9) Mise à jour immuable des listes (React state)

Plusieurs hooks manipulent les tableaux d’état avec `map()` pour appliquer une mise à jour locale après un changement :

- `toggleVerified` (citoyens)
- `toggleActive` (services)
- `updateService` (services)

Exemple :
```ts
setCitizens(prev => prev.map(c => c.id === id ? { ...c, is_verified: value } : c));
```

---

## 10) Autres algorithmes / petites logiques

- **Navigation** : le type `Page` (union string) guide le routage interne sans router externe.
- **Calcul dynamique des badges** : nombre d’items par filtre dans `ApplicationsPage`.
- **Gestion des loaders** : `loading` boolean utilisé pour afficher un spinner durant les requêtes.

---

> 🔎 Si tu veux que j’ajoute un volet « algorithmes détaillés par fichier » (avec pointer vers chaque fonction/ligne), dis-le moi et je l’ajoute.
