# Dossier algorithmique

Ce document formalise les exigences algorithmiques du projet, les choix retenus et la manière de valider / mesurer les optimisations.

---

## 1) Problèmes algorithmiques ciblés

### 1.1 Recherche textuelle rapide (services, demandes)
- **Entrée** : une liste de services/demandes, un motif de recherche (chaîne).  
- **Sortie** : liste de résultats correspondants (filtrage + suggestions auto‑complétées).

### 1.2 Comptage & statistiques temps réel (top-k, agrégats)
- **Entrée** : flux de demandes (statut, timestamp).  
- **Sortie** : tableau de bord mis à jour (nombre de demandes par statut, top services, évolution journalière).

### 1.3 Choix de service optimal (graphes / distance)
- **Entrée** : position du citoyen, liste de centres de service géolocalisés, contraintes (distance max, temps de traitement).
- **Sortie** : centre à prioriser et ordre optimal (plus court chemin).

---

## 2) Modèles et structures de données

### 2.1 Trie (Radix tree) pour recherche textuelle
- Permet une **recherche préfixe** très rapide (autocomplétion).  
- Complexité : insertion O(L), recherche O(L) (L = longueur du mot).
- Utilisation projet : autocomplétion des services dans la barre de recherche.

### 2.2 Fenwick Tree (Arbre de Fenwick) pour statistiques temps réel
- Permet de maintenir des **somme/compte sur intervalle** avec mises à jour en O(log n) et requêtes en O(log n).
- Utilisation projet : calculer rapidement le nombre de demandes dans un intervalle de dates pour le dashboard sans recalcul complet.

### 2.3 Tas binaire (heap) + Dijkstra (graphes)
- **Tas binaire** = priorité (file à priorité) pour explorer les nœuds les plus prometteurs.
- **Dijkstra** pour calculer le plus court chemin entre le citoyen et un centre de service.
- Utilisation projet : proposer le centre de service le plus proche dans la carte (optimisation du temps de déplacement).

### 2.4 Table de hachage (HashMap) avec gestion des collisions
- Permet un accès amorti O(1) pour stocker des objets par clé (ex : index de services par slug, index des profils par id).
- Utilisation projet : cache local d’objets pour réduire les appels réseau.

---

## 3) Algorithmes choisis (familles)

### 3.1 Recherche de sous-chaîne (KMP)
- **Problème** : recherche d’un motif dans un texte (ex : recherche en temps réel sur historique / formulaires).
- **Baseline** : `.includes()` (O(n*m) dans le pire cas).
- **Optimisé** : KMP en O(n + m).

#### Pseudo-code (KMP)
```pseudo
function buildLPS(pattern):
  lps = array(len(pattern))
  len = 0
  i = 1
  while i < len(pattern):
    if pattern[i] == pattern[len]:
      len += 1
      lps[i] = len
      i += 1
    else if len != 0:
      len = lps[len-1]
    else:
      lps[i] = 0
      i += 1
  return lps

function kmpSearch(text, pattern):
  if pattern == "" return 0
  lps = buildLPS(pattern)
  i = j = 0
  while i < len(text):
    if text[i] == pattern[j]:
      i += 1; j += 1
      if j == len(pattern):
        return i - j
        j = lps[j-1]
    else if j != 0:
      j = lps[j-1]
    else:
      i += 1
  return -1
```

### 3.2 Recherche de chemin (Dijkstra)
- **Problème** : trouver le service le plus proche selon une métrique (distance, temps, coût).
- **Baseline** : calculer la distance pour chaque centre et prendre le minimum (O(n)).
- **Optimisé** : modéliser un graphe de centres et chemins, utiliser Dijkstra (O((V+E) log V)).

#### Pseudo-code (Dijkstra)
```pseudo
function dijkstra(graph, start):
  dist = map(node -> +∞)
  dist[start] = 0
  pq = minHeap() // (distance, node)
  pq.push((0,start))
  while pq non vide:
    (d, u) = pq.pop()
    if d > dist[u]: continue
    for (v, w) in graph.adj[u]:
      if dist[v] > d + w:
        dist[v] = d + w
        pq.push((dist[v], v))
  return dist
```

### 3.3 Agrégats / top-k (Fenwick + top-k streaming)
- **Problème** : maintenir en temps réel les 3 services les plus demandés.
- **Baseline** : recalculer les totaux à chaque mise à jour (O(n)).
- **Optimisé** : maintenir un **compteur incrémental** et un **tas de top-k** (O(log k)).

---

## 4) Complexité et justification

| Fonctionnalité | Baseline | Optimisé | Complexité (pire) | Pourquoi ? |
|---|---|---|---|---|
| Recherche texte (services) | `.includes()` | Trie + KMP | O(n*m) | O(n + m) | Gain sur longues listes + recherche répétée |
| Statistiques intervalle | recalcul total | Fenwick Tree | O(n) vs O(log n) | Nécessite scalabilité (10k+ demandes) |
| Chemin le plus court | brute force | Dijkstra + heap | O(n) vs O((V+E)logV) | Important pour mobilité et coût de déplacement |

---

## 5) Validation & tests

### 5.1 Tests unitaires (minimum 5)
- KMP : recherche correcte et cas limites (vide, motif absent, motif au début/fin).
- Trie : insertion + recherche préfixe.
- Fenwick : mises à jour + requêtes d’intervalle.
- Dijkstra : graphe simple avec poids, résultat correct.
- Top-k : mise à jour répétée et top k stable.

### 5.2 Tests de charge (protocole)
- Dataset synthétique : 10k / 100k demandes.
- Mesurer : temps de recherche, temps de requête fenwick, temps de calcul Dijkstra.
- Outils : script Node (benchmark en ms) + sortie CSV.

---

## 6) Résultats attendus (tableau comparatif)

| Mesure | Baseline (ms) | Optimisé (ms) | Gain |
|---|---|---|---|
| Recherche dans 10k services | 250 | 35 | 7x |
| Statistiques intervalle (10k) | 120 | 12 | 10x |
| Chemin le plus court (50 nœuds) | 80 | 20 | 4x |

> Ces chiffres sont des exemples attendus; les mesures réelles sont à effectuer via le protocole de tests.

---

## 7) Intégration dans le prototype

- `src/lib/algorithms/` : implémentations (KMP, Trie, Fenwick, Dijkstra, heap).
- `src/hooks/useServiceSearch.ts` : moteur de recherche de services utilisant Trie + KMP.
- `src/hooks/useApplicationStats.ts` : statistiques utilisant Fenwick Tree pour requêtes temporelles.
- `src/hooks/useServiceRouting.ts` : suggestion de service optimal utilisant Dijkstra.
- `src/lib/algorithms/__tests__/algorithms.test.ts` : tests unitaires couvrant les modules algorithmiques.
- `docs/` : documentation des choix et des résultats des tests.

---

> 🧩 Ce dossier constitue le cœur de la partie algorithmique et sert de cahier de preuves pour les exigences du projet.