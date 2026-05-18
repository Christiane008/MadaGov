================================================================================
  MADAGASCAR NUMERIQUE 2035 — DOCUMENTATION OFFICIELLE
  Portail e-Gouvernement | Guide d'utilisation & Administration
================================================================================

  URL du projet    : https://alziadpzocsaysjnhbvk.supabase.co (base de données)
  Technologie      : React 18 + TypeScript + Vite + Tailwind CSS + Supabase
  Version          : 1.0.0
  Date             : Mars 2026

================================================================================
  TABLE DES MATIERES
================================================================================

  1. Vue d'ensemble du projet
  2. Architecture technique
  3. Guide citoyen — Utilisation du portail
  4. Guide administrateur — Portail Admin
  5. Accès au portail administrateur (étape par étape)
  6. Rôles et permissions
  7. Base de données — Structure
  8. Déploiement

================================================================================
  1. VUE D'ENSEMBLE DU PROJET
================================================================================

  Madagascar Numérique 2035 est un portail e-gouvernement centralisé qui permet
  aux citoyens malgaches d'effectuer toutes leurs démarches administratives en
  ligne, sans se déplacer physiquement dans les bureaux gouvernementaux.

  OBJECTIFS :
  - Digitaliser 100% des démarches individuelles-vers-gouvernement
  - Réduire les délais de traitement de semaines à quelques jours
  - Assurer une transparence totale sur l'état des dossiers
  - Éliminer la corruption liée aux documents papier

  SERVICES DISPONIBLES (54 services) :
  ┌─────────────────────────┬──────────────────────────────────────────────┐
  │ Catégorie               │ Services inclus                              │
  ├─────────────────────────┼──────────────────────────────────────────────┤
  │ Identité & Documents    │ Carte d'identité, Passeport, Acte de         │
  │                         │ naissance, Acte de décès, Acte de mariage,   │
  │                         │ Acte de divorce, Certificat de célibat        │
  ├─────────────────────────┼──────────────────────────────────────────────┤
  │ Visa & Séjour           │ Demande de visa, Permis de séjour,           │
  │                         │ Certificat de résidence, Certificat de        │
  │                         │ nationalité                                   │
  ├─────────────────────────┼──────────────────────────────────────────────┤
  │ Entreprise & Commerce   │ Enregistrement entreprise, Registre du       │
  │                         │ commerce, NIF, CNAPS, Permis de travail       │
  ├─────────────────────────┼──────────────────────────────────────────────┤
  │ Véhicules & Transport   │ Permis de conduire, Immatriculation           │
  │                         │ véhicule, Certificat d'inspection             │
  ├─────────────────────────┼──────────────────────────────────────────────┤
  │ Santé & Social          │ Acte de naissance à l'hôpital, Certificat    │
  │                         │ médical, Allocations familiales               │
  ├─────────────────────────┼──────────────────────────────────────────────┤
  │ Éducation               │ Demande de diplôme, Équivalence de diplôme   │
  ├─────────────────────────┼──────────────────────────────────────────────┤
  │ Légalisation            │ Légalisation de documents, Apostille          │
  └─────────────────────────┴──────────────────────────────────────────────┘

================================================================================
  2. ARCHITECTURE TECHNIQUE
================================================================================

  FRONTEND :
  ├── React 18 avec TypeScript (typage strict)
  ├── Vite 5 (serveur de développement & build de production)
  ├── Tailwind CSS (design system avec couleurs nationales MG)
  ├── Lucide React (iconographie)
  └── Routage par état (useState) — pas de React Router

  BACKEND / BASE DE DONNÉES :
  ├── Supabase (PostgreSQL hébergé)
  ├── Supabase Auth (authentification email/mot de passe)
  ├── Row Level Security (RLS) sur toutes les tables
  └── Migrations versionnées dans /supabase/migrations/

  COULEURS NATIONALES :
  ├── Rouge Madagascar  : #FC3D32
  ├── Vert Madagascar   : #007F3B
  ├── Marine admin      : #0F2942
  └── Blanc             : #FFFFFF

  STRUCTURE DES FICHIERS :
  project/
  ├── src/
  │   ├── App.tsx                    — Point d'entrée, routage principal
  │   ├── main.tsx                   — Bootstrap React
  │   ├── index.css                  — Styles globaux
  │   ├── lib/
  │   │   └── supabase.ts            — Client Supabase singleton
  │   ├── types/
  │   │   └── index.ts               — Interfaces TypeScript centralisées
  │   ├── hooks/
  │   │   ├── useAuth.ts             — Authentification citoyens
  │   │   ├── useApplications.ts     — Dossiers du citoyen connecté
  │   │   ├── useServices.ts         — Catalogue des services
  │   │   ├── useNotifications.ts    — Notifications du citoyen
  │   │   └── useAdmin.ts            — Hooks admin (4 hooks)
  │   ├── components/
  │   │   ├── layout/
  │   │   │   ├── Header.tsx         — En-tête portail citoyen
  │   │   │   ├── Footer.tsx         — Pied de page
  │   │   │   └── AdminSidebar.tsx   — Barre latérale admin
  │   │   └── ui/
  │   │       ├── Badge.tsx          — Composant badge statut
  │   │       └── LoadingSpinner.tsx — Indicateurs de chargement
  │   └── pages/
  │       ├── LandingPage.tsx        — Page d'accueil publique
  │       ├── AuthPage.tsx           — Connexion / inscription
  │       ├── DashboardPage.tsx      — Tableau de bord citoyen
  │       ├── ServicesPage.tsx       — Catalogue des services
  │       ├── ServiceDetailPage.tsx  — Formulaire de demande
  │       ├── ApplicationsPage.tsx   — Mes dossiers
  │       ├── TrackingPage.tsx       — Suivi en temps réel
  │       ├── NotificationsPage.tsx  — Centre de notifications
  │       ├── ProfilePage.tsx        — Profil citoyen
  │       └── admin/
  │           ├── AdminLayout.tsx         — Conteneur admin global
  │           ├── AdminDashboard.tsx      — KPIs et statistiques
  │           ├── AdminApplications.tsx   — File des demandes
  │           ├── AdminApplicationDetail.tsx — Révision d'un dossier
  │           ├── AdminCitizens.tsx       — Gestion des citoyens
  │           ├── AdminServices.tsx       — Gestion des services
  │           └── AdminReports.tsx        — Rapports & graphiques
  └── supabase/
      └── migrations/                — Fichiers SQL versionnés

================================================================================
  3. GUIDE CITOYEN — UTILISATION DU PORTAIL
================================================================================

  ÉTAPE 1 — CRÉER UN COMPTE
  ─────────────────────────
  1. Accéder au portail et cliquer sur "Commencer" ou "Se connecter"
  2. Choisir l'onglet "Créer un compte"
  3. Renseigner : Nom complet, adresse email, mot de passe (min. 6 caractères)
  4. Cliquer sur "Créer mon compte"
  5. Le profil est automatiquement créé dans la base de données

  ÉTAPE 2 — COMPLÉTER SON PROFIL
  ───────────────────────────────
  1. Accéder à "Mon Profil" via la navigation
  2. Renseigner : Date de naissance, Numéro CIN, Téléphone, Adresse, Région
  3. Sauvegarder les modifications

  ÉTAPE 3 — SOUMETTRE UNE DEMANDE
  ────────────────────────────────
  1. Aller dans "Services" pour parcourir le catalogue
  2. Filtrer par catégorie ou rechercher par mot-clé
  3. Cliquer sur un service pour voir les détails
  4. Consulter les documents requis dans "Documents nécessaires"
  5. Remplir le formulaire spécifique au service
  6. Cliquer sur "Soumettre la demande"
  7. Un numéro de référence unique est automatiquement attribué (ex: MG-2035-XXXXX)

  ÉTAPE 4 — SUIVRE SA DEMANDE
  ────────────────────────────
  1. Aller dans "Mes Demandes" ou "Suivi"
  2. Voir l'état de chaque dossier en temps réel

  STATUTS DES DEMANDES :
  ┌────────────────┬─────────────────────────────────────────────────────┐
  │ Statut         │ Signification                                       │
  ├────────────────┼─────────────────────────────────────────────────────┤
  │ En attente     │ Demande reçue, en attente d'attribution              │
  │ En révision    │ Un agent examine votre dossier                      │
  │ Approuvée      │ Dossier validé, traitement final en cours           │
  │ Complétée      │ Document prêt, vous pouvez le récupérer            │
  │ Rejetée        │ Dossier refusé (motif indiqué dans les notes)      │
  └────────────────┴─────────────────────────────────────────────────────┘

  ÉTAPE 5 — NOTIFICATIONS
  ────────────────────────
  Chaque changement de statut génère automatiquement une notification.
  Accéder aux notifications via l'icône cloche dans l'en-tête.

================================================================================
  4. GUIDE ADMINISTRATEUR — PORTAIL ADMIN
================================================================================

  Le portail administrateur est accessible aux agents gouvernementaux ayant
  un compte avec un rôle admin enregistré dans la table `admin_roles`.

  PAGES DU PORTAIL ADMIN :

  4.1 TABLEAU DE BORD (admin-dashboard)
  ───────────────────────────────────────
  - KPIs en temps réel : total demandes, en attente, approuvées, taux de complétion
  - Graphique de répartition par catégorie
  - Liste des demandes récentes avec accès direct
  - Panneau "Action requise" : demandes urgentes en attente

  4.2 DEMANDES CITOYENNES (admin-applications)
  ─────────────────────────────────────────────
  - Tableau complet de toutes les demandes de tous les citoyens
  - Recherche par numéro de référence, nom du citoyen, service
  - Filtres : statut, catégorie, tri par date/statut/nom
  - Indicateurs de priorité (rouge = urgent, jaune = moyen, vert = normal)
  - Cliquer sur une demande pour l'ouvrir en détail

  4.3 DÉTAIL D'UNE DEMANDE (admin-application-detail)
  ─────────────────────────────────────────────────────
  - Informations complètes du citoyen (nom, email, téléphone, CIN)
  - Données du formulaire soumis (tous les champs renseignés par le citoyen)
  - Informations sur le service demandé
  - Zone de notes administratives (pour justifier un rejet ou ajouter des infos)
  - Boutons d'action selon le statut actuel :
    * Pending      → "Mettre en révision" | "Rejeter"
    * En révision  → "Approuver" | "Rejeter"
    * Approuvée    → "Marquer comme complétée" | "Rejeter"
    * Complétée    → (aucune action, dossier fermé)
    * Rejetée      → "Réouvrir en révision"
  - IMPORTANT : Chaque changement de statut envoie automatiquement une
    notification au citoyen concerné.

  4.4 GESTION DES CITOYENS (admin-citizens)
  ───────────────────────────────────────────
  - Liste complète de tous les citoyens inscrits
  - Statistiques : total, vérifiés, non vérifiés, avec dossiers
  - Recherche par nom, email, CIN, région
  - Filtre : tous / vérifiés / non vérifiés
  - Toggle de vérification d'identité (bouton on/off par citoyen)
    NOTE : La vérification = l'agent a confirmé l'identité du citoyen

  4.5 GESTION DES SERVICES (admin-services)
  ───────────────────────────────────────────
  - Liste de tous les 54 services avec leurs paramètres
  - Filtrage par catégorie
  - Modification inline du délai de traitement (en jours)
  - Modification inline des frais (en Ariary)
  - Toggle actif/inactif : un service désactivé n'apparaît plus pour les citoyens
  NOTE : Les rôles "viewer" ne peuvent pas modifier les services.

  4.6 RAPPORTS & STATISTIQUES (admin-reports)
  ─────────────────────────────────────────────
  - Graphique d'activité mensuelle (12 derniers mois simulés)
  - Graphique par catégorie de services
  - Top 5 des services les plus demandés
  - Distribution des statuts avec pourcentages
  - Bouton "Exporter le rapport" (CSV)

================================================================================
  5. ACCÉDER AU PORTAIL ADMINISTRATEUR (ÉTAPE PAR ÉTAPE)
================================================================================

  PRÉREQUIS : Avoir un compte Supabase avec accès au projet.

  ─────────────────────────────────────────────────────────────────────────────
  ÉTAPE 1 : Créer un compte citoyen sur le portail
  ─────────────────────────────────────────────────────────────────────────────
  1. Aller sur le portail web
  2. Cliquer sur "Se connecter"
  3. Choisir "Créer un compte"
  4. Remplir : nom, email, mot de passe
  5. Soumettre → Le compte est créé dans Supabase Auth
  6. Noter l'adresse email utilisée (ex: admin@madagascar.gov.mg)

  ─────────────────────────────────────────────────────────────────────────────
  ÉTAPE 2 : Récupérer l'UUID du nouvel utilisateur
  ─────────────────────────────────────────────────────────────────────────────
  1. Aller sur : https://supabase.com/dashboard
  2. Ouvrir le projet "alziadpzocsaysjnhbvk"
  3. Cliquer sur "Authentication" dans le menu gauche
  4. Cliquer sur "Users"
  5. Trouver l'utilisateur créé à l'étape 1
  6. Copier son UUID (format: xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx)

  ─────────────────────────────────────────────────────────────────────────────
  ÉTAPE 3 : Insérer le rôle admin dans la base de données
  ─────────────────────────────────────────────────────────────────────────────
  1. Dans le dashboard Supabase, cliquer sur "SQL Editor"
  2. Copier et exécuter la requête suivante en remplaçant les valeurs :

  ┌──────────────────────────────────────────────────────────────────────────┐
  │                                                                          │
  │  INSERT INTO admin_roles (user_id, role, department, full_name)         │
  │  VALUES (                                                                │
  │    'COLLER-UUID-ICI',          -- UUID copié à l'étape 2               │
  │    'super_admin',              -- Rôle (voir section 6)                │
  │    'Direction Générale',       -- Département                          │
  │    'Nom Prénom Administrateur' -- Nom affiché dans l'interface         │
  │  );                                                                      │
  │                                                                          │
  └──────────────────────────────────────────────────────────────────────────┘

  EXEMPLE CONCRET :
  INSERT INTO admin_roles (user_id, role, department, full_name)
  VALUES (
    'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
    'super_admin',
    'Ministère de l''Intérieur',
    'Jean Rakoto'
  );

  3. Cliquer sur "Run" pour exécuter

  ─────────────────────────────────────────────────────────────────────────────
  ÉTAPE 4 : Accéder au portail admin sur le site
  ─────────────────────────────────────────────────────────────────────────────
  1. Revenir sur le portail web
  2. Se connecter avec le compte email/mot de passe créé à l'étape 1
  3. Un bouton "Administration" apparaît automatiquement dans l'en-tête
     (visible uniquement pour les utilisateurs avec un rôle admin actif)
  4. Cliquer sur "Administration"
  5. Le portail admin s'ouvre avec accès complet

  NOTE SÉCURITÉ : Si le bouton "Administration" n'apparaît pas après connexion,
  vérifier que :
  - L'UUID est correct dans la table admin_roles
  - Le champ is_active = true dans admin_roles
  - L'utilisateur est bien connecté avec le bon email

  ─────────────────────────────────────────────────────────────────────────────
  QUITTER LE PORTAIL ADMIN
  ─────────────────────────────────────────────────────────────────────────────
  - Cliquer sur "Retour au portail citoyen" en bas de la barre latérale admin
  - Ou cliquer sur "Se déconnecter" pour se déconnecter complètement

================================================================================
  6. RÔLES ET PERMISSIONS
================================================================================

  TABLEAU DES RÔLES :
  ┌──────────────┬──────────────┬──────────────────────────────────────────────┐
  │ Rôle         │ Niveau       │ Permissions                                  │
  ├──────────────┼──────────────┼──────────────────────────────────────────────┤
  │ super_admin  │ 4 (Maximum)  │ Tout faire : lecture, écriture, modification │
  │              │              │ des services, gestion des citoyens,          │
  │              │              │ changement de statut, accès rapports         │
  ├──────────────┼──────────────┼──────────────────────────────────────────────┤
  │ manager      │ 3            │ Tout faire sauf : pas de modification des    │
  │              │              │ paramètres système. Peut changer statuts,    │
  │              │              │ vérifier citoyens, modifier services         │
  ├──────────────┼──────────────┼──────────────────────────────────────────────┤
  │ agent        │ 2            │ Traiter les demandes (changer statuts),      │
  │              │              │ lire les profils, lire les services.         │
  │              │              │ Ne peut pas modifier les services            │
  ├──────────────┼──────────────┼──────────────────────────────────────────────┤
  │ viewer       │ 1 (Minimum)  │ Lecture seule. Peut voir toutes les données  │
  │              │              │ mais ne peut rien modifier ni changer aucun  │
  │              │              │ statut                                       │
  └──────────────┴──────────────┴──────────────────────────────────────────────┘

  DÉPARTEMENTS DISPONIBLES :
  - direction_generale   → Direction Générale
  - interieur            → Ministère de l'Intérieur
  - affaires_etrangeres  → Affaires Étrangères
  - justice              → Ministère de la Justice
  - finances             → Ministère des Finances
  - sante                → Ministère de la Santé
  - education            → Ministère de l'Éducation
  - transport            → Ministère du Transport
  - general              → Général (par défaut)

  AJOUTER UN NOUVEL AGENT (via SQL Editor Supabase) :
  INSERT INTO admin_roles (user_id, role, department, full_name)
  VALUES (
    'UUID-DU-NOUVEL-AGENT',
    'agent',
    'interieur',
    'Prénom Nom Agent'
  );

  DÉSACTIVER UN ADMIN (sans le supprimer) :
  UPDATE admin_roles SET is_active = false WHERE user_id = 'UUID-A-DESACTIVER';

  CHANGER LE RÔLE D'UN ADMIN :
  UPDATE admin_roles SET role = 'manager' WHERE user_id = 'UUID-ADMIN';

================================================================================
  7. BASE DE DONNÉES — STRUCTURE
================================================================================

  TABLES PRINCIPALES :

  profiles
  ├── id              uuid (FK → auth.users.id)
  ├── full_name       text
  ├── date_of_birth   date
  ├── national_id     text (unique, numéro CIN)
  ├── phone           text
  ├── address         text
  ├── region          text
  ├── avatar_url      text
  ├── is_verified     boolean (default: false)
  └── created_at / updated_at

  services
  ├── id              uuid
  ├── slug            text (identifiant URL, ex: "birth-certificate")
  ├── title           text (en anglais)
  ├── title_fr        text (en français, affiché aux citoyens)
  ├── description_fr  text
  ├── category        text (ex: "identity", "business", "vehicle"...)
  ├── icon            text (nom icône Lucide React)
  ├── processing_days integer (délai estimé)
  ├── fee             integer (frais en Ariary)
  ├── requirements    jsonb (liste des documents requis)
  └── is_active       boolean

  applications
  ├── id              uuid
  ├── service_id      uuid (FK → services.id)
  ├── user_id         uuid (FK → auth.users.id)
  ├── status          text (pending|under_review|approved|rejected|completed)
  ├── reference_number text (unique, ex: "MG-2035-A7K3P")
  ├── submitted_at    timestamptz
  ├── updated_at      timestamptz
  ├── notes           text (notes du citoyen)
  ├── admin_notes     text (notes de l'agent)
  └── form_data       jsonb (données du formulaire rempli)

  notifications
  ├── id              uuid
  ├── user_id         uuid (FK → auth.users.id)
  ├── title           text
  ├── message         text
  ├── type            text (info|success|warning|error)
  ├── is_read         boolean
  └── created_at

  admin_roles
  ├── id              uuid
  ├── user_id         uuid (FK → auth.users.id, unique)
  ├── role            text (super_admin|manager|agent|viewer)
  ├── department      text
  ├── full_name       text
  └── is_active       booleana

  SÉCURITÉ RLS (Row Level Security) :
  - Citoyens : accès uniquement à LEURS propres données (profiles, applications, notifications)
  - Admins actifs : accès en lecture/écriture à TOUTES les données
  - La fonction is_admin() vérifie : EXISTS(SELECT 1 FROM admin_roles WHERE user_id = auth.uid() AND is_active = true)

================================================================================
  8. DÉPLOIEMENT
================================================================================

  DÉVELOPPEMENT LOCAL :
  1. npm install
  2. Vérifier le fichier .env avec les clés Supabase
  3. npm run dev  (serveur sur http://localhost:5173)

  BUILD DE PRODUCTION :
  1. npm run build
  2. Les fichiers générés sont dans /dist/
  3. Le fichier /dist/_redirects gère le routage SPA (ex: Netlify/Vercel)

  VARIABLES D'ENVIRONNEMENT REQUISES (.env) :
  VITE_SUPABASE_URL=https://[projet-id].supabase.co
  VITE_SUPABASE_ANON_KEY=[clé-anon-publique]

  HÉBERGEMENT RECOMMANDÉ :
  - Netlify (drag & drop du dossier /dist)
  - Vercel (connecter le repo GitHub)
  - Cloudflare Pages

================================================================================
  CONTACT & SUPPORT
================================================================================

  Portail web      : Madagascar Numérique 2035
  Base de données  : Supabase (alziadpzocsaysjnhbvk)
  Email support    : support@madagascar-numerique.mg
  Téléphone        : +261 20 22 000 00

  Ministère du Numérique et des Télécommunications
  Antananarivo, Madagascar

================================================================================
  FIN DU DOCUMENT — MADAGASCAR NUMERIQUE 2035 © 2035
================================================================================
