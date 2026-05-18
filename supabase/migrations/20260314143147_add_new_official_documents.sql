
/*
  # Add New Official Documents & Services

  ## Overview
  Adds missing official government document services to the platform.

  ## New Services Added

  ### Civil (État Civil)
  - death-certificate: Acte de décès
  - divorce-certificate: Acte de divorce
  - single-status: Certificat de célibat

  ### Identity
  - visa: Visa de voyage
  - residence-certificate: Certificat de résidence
  - nationality-certificate: Certificat de nationalité malgache
  - residence-permit: Carte de séjour (for foreigners)

  ### Justice
  - document-legalization: Légalisation de documents
  - apostille: Apostille (international certification)

  ### Education
  - diploma-request: Demande de diplôme officiel
  - equivalence: Équivalence de diplôme étranger

  ### Economy
  - work-permit: Permis de travail
  - nif: Numéro d'Identification Fiscale

  ### Social / Health
  - medical-certificate: Certificat médical officiel
  - cnaps-registration: Affiliation CNAPS

  ## Notes
  - All services use ON CONFLICT DO NOTHING to be safe to re-run
  - Requirements stored as JSONB array of strings
*/

INSERT INTO services (slug, title, title_fr, description, description_fr, category, icon, processing_days, fee, requirements, is_active)
VALUES

-- ========== CIVIL ==========
(
  'death-certificate',
  'Death Certificate',
  'Acte de Décès',
  'Official death registration document.',
  'Demande d''extrait ou de copie intégrale d''acte de décès pour usage administratif, successoral ou légal.',
  'civil', 'file-text', 3, 2000,
  '["Pièce d''identité du déclarant", "Justificatif du lien de parenté avec le défunt", "Certificat de décès établi par un médecin", "Livret de famille (si disponible)"]',
  true
),
(
  'divorce-certificate',
  'Divorce Certificate',
  'Acte de Divorce',
  'Official divorce record extract.',
  'Demande d''extrait d''acte de divorce prononcé par le tribunal pour usage administratif et légal.',
  'civil', 'file-text', 5, 3000,
  '["CNI des deux ex-époux", "Jugement de divorce définitif", "Acte de mariage original", "Livret de famille"]',
  true
),
(
  'single-status',
  'Certificate of Single Status',
  'Certificat de Célibat',
  'Proof of unmarried civil status.',
  'Document officiel attestant qu''une personne n''est pas mariée, requis pour certaines démarches (mariage, visa, etc.).',
  'civil', 'file-text', 3, 2000,
  '["CNI valide", "Acte de naissance", "Déclaration sur l''honneur de célibat", "Justificatif de domicile"]',
  true
),

-- ========== IDENTITY ==========
(
  'visa',
  'Travel Visa',
  'Visa de Voyage',
  'Entry or exit visa for international travel.',
  'Demande de visa d''entrée, de sortie ou de transit pour voyager à l''étranger ou accueillir des visiteurs étrangers à Madagascar.',
  'identity', 'globe', 15, 50000,
  '["Passeport valide (6 mois min.)", "Formulaire de demande de visa complété", "Photo biométrique récente", "Justificatif d''hébergement", "Preuve de ressources financières suffisantes", "Billet d''avion aller-retour", "Assurance voyage internationale"]',
  true
),
(
  'residence-certificate',
  'Certificate of Residence',
  'Certificat de Résidence',
  'Official proof of home address.',
  'Document officiel délivré par la commune attestant du domicile légal d''un citoyen sur le territoire malgache.',
  'identity', 'map-pin', 3, 1000,
  '["CNI ou passeport valide", "Facture d''eau ou d''électricité (moins de 3 mois)", "Contrat de bail ou titre de propriété", "Formulaire de déclaration de domicile"]',
  true
),
(
  'nationality-certificate',
  'Nationality Certificate',
  'Certificat de Nationalité Malgache',
  'Proof of Malagasy citizenship.',
  'Document officiel attestant de la nationalité malgache, requis pour certaines formalités administratives ou judiciaires.',
  'identity', 'shield', 14, 5000,
  '["Acte de naissance malgache", "CNI", "Actes de naissance des parents", "Justificatif de résidence", "Formulaire de demande"]',
  true
),
(
  'residence-permit',
  'Residence Permit',
  'Carte de Séjour',
  'Residence permit for foreign nationals.',
  'Titre de séjour permettant aux ressortissants étrangers de résider légalement à Madagascar pour une durée déterminée.',
  'identity', 'credit-card', 30, 120000,
  '["Passeport étranger valide", "Visa d''entrée en cours de validité", "Justificatif d''hébergement stable", "Preuve de revenus ou de ressources", "Contrat de travail ou d''investissement", "Extrait de casier judiciaire du pays d''origine", "3 photos d''identité biométrique"]',
  true
),

-- ========== JUSTICE ==========
(
  'document-legalization',
  'Document Legalization',
  'Légalisation de Documents',
  'Official authentication of document signatures.',
  'Service de légalisation de signature ou de copie conforme de documents officiels pour usage en droit malgache ou à l''étranger.',
  'justice', 'stamp', 5, 8000,
  '["Document original à légaliser", "CNI du signataire", "Copie de la pièce d''identité", "Formulaire de demande de légalisation"]',
  true
),
(
  'apostille',
  'Apostille',
  'Apostille (Certification Internationale)',
  'International document certification under the Hague Convention.',
  'Certification internationale de documents publics malgaches destinés à être utilisés dans un pays étranger signataire de la Convention de La Haye.',
  'justice', 'award', 10, 15000,
  '["Document public original à certifier", "CNI ou passeport", "Formulaire de demande d''apostille", "Justificatif de l''usage prévu à l''étranger"]',
  true
),

-- ========== EDUCATION ==========
(
  'diploma-request',
  'Official Diploma Request',
  'Demande de Diplôme Officiel',
  'Request for an official academic diploma.',
  'Demande de délivrance ou de duplicata de diplôme officiel délivré par l''État malgache (BEPC, Baccalauréat, Licence, Master).',
  'education', 'graduation-cap', 21, 10000,
  '["CNI", "Relevés de notes originaux", "Attestation de réussite", "Preuve de paiement des frais de scolarité", "Photos d''identité"]',
  true
),
(
  'diploma-equivalence',
  'Foreign Diploma Equivalence',
  'Équivalence de Diplôme Étranger',
  'Recognition of a foreign diploma in Madagascar.',
  'Demande de reconnaissance officielle d''un diplôme obtenu à l''étranger auprès du Ministère de l''Éducation Nationale malgache.',
  'education', 'graduation-cap', 30, 15000,
  '["Diplôme original ou copie certifiée conforme", "Traduction officielle certifiée", "Relevés de notes complets", "Programme détaillé des études", "CNI ou passeport", "Formulaire de demande"]',
  true
),

-- ========== ECONOMY ==========
(
  'work-permit',
  'Work Permit',
  'Permis de Travail',
  'Authorization for foreign nationals to work in Madagascar.',
  'Autorisation officielle permettant à un ressortissant étranger d''exercer une activité professionnelle salariée sur le territoire malgache.',
  'economy', 'briefcase', 21, 80000,
  '["Passeport valide", "Contrat de travail signé par les deux parties", "Carte de séjour valide", "Diplômes et CV", "Casier judiciaire du pays d''origine", "Certificat médical", "Avis d''embauche validé par le Ministère du Travail"]',
  true
),
(
  'nif-registration',
  'NIF Registration',
  'Numéro d''Identification Fiscale (NIF)',
  'Tax identification number for individuals and businesses.',
  'Attribution du Numéro d''Identification Fiscale (NIF) obligatoire pour toute activité économique légale à Madagascar.',
  'finance', 'receipt', 7, 0,
  '["CNI ou passeport", "Justificatif de domicile", "Formulaire de déclaration fiscale", "Statuts de l''entreprise (pour les personnes morales)"]',
  true
),

-- ========== SOCIAL ==========
(
  'medical-certificate',
  'Official Medical Certificate',
  'Certificat Médical Officiel',
  'State-certified medical document for administrative use.',
  'Certificat médical officiel délivré par un établissement public de santé, requis pour les démarches administratives (emploi, études, visa, sport).',
  'social', 'heart', 2, 3000,
  '["CNI ou passeport", "Carnet de santé (si disponible)", "Formulaire de demande selon l''usage", "Résultats d''examens récents (si requis)"]',
  true
),
(
  'cnaps-registration',
  'CNAPS Social Security Registration',
  'Affiliation CNAPS (Sécurité Sociale)',
  'Registration with the national social security system.',
  'Inscription au régime de protection sociale malgache (CNAPS) pour bénéficier de la couverture maladie, retraite et accidents du travail.',
  'social', 'users', 10, 0,
  '["CNI", "Contrat de travail ou attestation d''employeur", "Formulaire d''affiliation CNAPS", "Photo d''identité", "Actes de naissance des ayants droit (conjoint, enfants)"]',
  true
)

ON CONFLICT (slug) DO NOTHING;
