# Cahier des charges

## 1. Contexte & finalité

Madagascar Numérique 2035 est une plateforme citoyenne visant à simplifier les démarches administratives en ligne (demande de documents, services publics, suivi de dossier, communication avec l’administration). Le système doit être réaliste, fonctionnel dans des conditions de connectivité dégradée et démontrer une maîtrise avancée des algorithmes et des structures de données.

## 2. Objectifs (vision)

- Permettre à un citoyen de **consulter**, **demander**, **suivre** et **gérer** des services publics.
- Fournir à des agents / administrateurs un **tableau de bord** pour suivre et traiter les demandes.
- Garantir **accessibilité**, **multilinguisme (FR/MG)** et **résilience** (faible débit, déconnexions occasionnelles).

## 3. Périmètre fonctionnel

### 3.1 Utilisateurs
- **Citoyen** : s’inscrit, met à jour son profil, demande un service, suit ses demandes.
- **Administrateur** : consulte les demandes, change le statut, publie des notifications.

### 3.2 Cas d’usage principaux
1. Inscription / connexion (authentification Supabase).
2. Remplir un profil (données personnelles, vérification). 
3. Liste des services disponibles, recherche/filtrage (par mot-clé, catégorie).
4. Soumettre une nouvelle demande pour un service.
5. Suivre l’avancement d’une demande (statut, historique).
6. Recevoir des notifications (statut modifié, action requise).
7. Pour l’admin : gestion des demandes (filtre/statistiques, changement de statut, notification), gestion des utilisateurs.

## 4. Contraintes (réalisme 2035)

### Contraintes déclarées (≥ 3)
1. **Connectivité intermittente / faible débit** : l’application doit minimiser l’échange de données et supporter une reprise après interruption.
2. **Multilingue (FR/MG)** : interface bilingue avec contenu FR / MG.
3. **Accessibilité (handicap)** : navigation clavier, contraste, labels ARIA.

### Impacts sur l’architecture & l’algorithme
- **Cache local + syncing différé** pour résistance à la perte de connexion.
- **Compression et pagination** pour limiter la bande passante.
- **Choix de structures de données** (e.g. trie pour recherche locale, fenwick pour statistiques rapides) pour limiter les calculs côté client.

## 5. Exigences algorithmiques / structures de données

### Algorithmes (obligatoires)
- **Graphes** (Dijkstra/A*) pour proposer un service optimal basé sur distance / disponibilité.
- **Recherche / chaîne** (KMP/Rabin-Karp) pour recherche de texte ultra rapide dans les services et historiques.
- **Fenêtrage / streaming** (top-k, agrégats) pour statistiques temps-réel sur les demandes.

### Structures de données (obligatoires)
- **Tas binaire** : calcul de priorité (ex : file d’attente d’urgence).
- **Trie / Radix tree** : recherche textuelle (autocomplete).
- **Union-Find** : regroupement de demandes connexes (ex : mêmes documents, même utilisateur) / prétraitement pour statistiques.

*Le dossier algorithmique détaille les choix et la justification de ces structures.*

## 6. Données

- Jeu de données synthétique fourni dans `/data/` (services, profils, demandes, notifications).
- Orienté réalisme : volumes modulables (ex : 1k, 10k, 100k demandes) pour mesurer performances.

## 7. Livrables attendus (format)

- **Prototype exécutable** : instructions de lancement dans `README.md`.
- **Code source** : dossier `src/` et `supabase/`.
- **Jeu de données** : dossier `data/` + description.
- **Cahier des charges** : ce document.
- **Dossier d’architecture** : `docs/ARCHITECTURE.md`.
- **Dossier algorithmique** : `docs/ALGORITHMIQUE.md`.
- **Pitch + démo** : `docs/PITCH.md`.

---

> Ce cahier des charges est une base de travail : il peut être enrichi par des jalons, diagrammes et protocoles de mesure au fur et à mesure de l’avancement.