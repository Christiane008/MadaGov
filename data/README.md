# Jeu de données (synthétique)

Ce dossier contient des exemples de données permettant de simuler le fonctionnement de la plateforme sans accès à un vrai backend.

## Fichiers

- `sample_services.json` : catalogue de services publics (id, titre, catégorie, temps de traitement, coût).
- `sample_profiles.json` : profils utilisateurs fictifs.
- `sample_applications.json` : demandes fictives liées aux profils et services.

## Utilisation

1. Copier les fichiers JSON dans votre instance Supabase (ou utiliser un script d’insertion).
2. Ajuster les identifiants (`user_id`, `service_id`) pour correspondre à la base.

## Volume

Les fichiers sont conçus pour être extensibles : vous pouvez générer 1k / 10k / 100k en dupliquant et modifiant les enregistrements (scripts recommandés à ajouter si nécessaire).
