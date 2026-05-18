# Madagascar Numérique 2035

Prototype d’une plateforme citoyenne pour gérer les démarches administratives en ligne (services, demandes, suivi, notifications).

## ⚙️ Exécution

1) Installer les dépendances

```bash
npm install
```

2) Lancer le serveur de développement

```bash
npm run dev
```

3) Build de production

```bash
npm run build
```

## 📁 Structure

- `src/` : code source (React + TypeScript) 
- `supabase/` : définitions de migrations de schéma
- `docs/` : livrables (cahier des charges, architecture, algorithmique, pitch, dataset)
- `data/` : jeux de données synthétiques

## 🧪 Tests

Des tests unitaires sont configurés avec **Vitest** et couvrent les modules algorithmiques (Trie, KMP, Fenwick, Dijkstra).

```bash
npm run test
```

Le dossier `docs/` contient une proposition de plan de tests unitaires et de protocole de validation.

## ✅ Objectifs du prototype

- **Prototype web fonctionnel** (React + Supabase)
- **Démarche documentaire** (cahier des charges, architecture, algorithmique, pitch)
- **Contraintes réalistes** (faible débit, multilingue FR/MG, accessibilité, déconnexion)
- **Approche algorithmique** (dossier dédié + propositions d’optimisations)

---

> Pour toute modification fonctionnelle ou intégration d’algorithmes, utilisez `src/lib/` pour regrouper les modules algorithmiques (non liés à l’UI).