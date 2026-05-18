# Pitch (5 min) + démonstration (5 min)

## 🎯 Objectif du pitch
Présenter rapidement : le problème, la solution, les contraintes traitées, et démontrer 2 parcours utilisateurs en 5 minutes.

---

## 1) Structure du pitch (5 min)

### 1.1 Introduction (30s)
- Contexte : Madagascar 2035, numérisation des services publics.
- Problème : démarches lentes, dispersion d’informations, manque de suivi.

### 1.2 Solution proposée (1min)
- Une plateforme web (citoyens + admins) :
  - Catalogue des services
  - Dépôt de demandes + suivi de l’avancement
  - Tableau de bord admin + notifications
- Aspects différenciants : résistance à la déconnexion, multilingue FR/MG, optimisation algorithmique.

### 1.3 Contraintes prises en compte (1min)
- **Connectivité intermittente** : cache local + reprise automatique.
- **Faible débit** : pagination, requêtes minimales, filtrage côté client.
- **Accessibilité** : navigation clavier, contrastes, ARIA.

### 1.4 Algorithmes & structures (1min)
- Recherche rapide : **Trie + KMP**.
- Statistiques temps réel : **Fenwick tree**, top-k.
- Choix de services optimisés : **Dijkstra + tas binaire**.
- Structures : Trie, Tas, Fenwick, table de hachage.

### 1.5 Résultats (1min)
- Prototype fonctionnel (application web) avec démo.
- Dossier algorithmique attestant des optimisations et des mesures.

---

## 2) Démonstration (5 min)

### 2.1 Parcours utilisateur 1 : Citoyen
1. Connexion / inscription.
2. Recherche d’un service (autocomplétion via Trie).
3. Soumission d’une demande.
4. Consultation du suivi (statut + progression).

### 2.2 Parcours utilisateur 2 : Administrateur
1. Connexion admin.
2. Filtrage des demandes (statut + recherche).
3. Mise à jour du statut d’une demande => génération de notification.
4. Visualisation des statistiques (top services, repartition des statuts).

---

## 3) Messages clés pour la démo

- Le système est conçu pour fonctionner même en situation de connexion instable.
- Les modules algorithmiques sont découplés pour être testables et mesurables.
- La plateforme répond à un besoin réel (démarches publiques) en réduisant le temps de traitement grâce à des optimisations.

---

## 4) Commandes à exécuter durant la démo

```bash
npm install
npm run dev
```

> Ouvrir `http://localhost:5173/` et suivre les deux parcours décrits.
