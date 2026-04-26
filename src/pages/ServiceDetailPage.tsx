import React, { useState } from 'react';
import {
  ArrowLeft, Clock, CreditCard, CheckCircle, FileText, AlertCircle,
  Send, ChevronRight
} from 'lucide-react';
import { Service, CATEGORY_META, Page } from '../types';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';

interface ServiceDetailPageProps {
  service: Service;
  onBack: () => void;
  onNavigate: (page: Page) => void;
  onSubmit: (serviceId: string, formData: Record<string, unknown>) => Promise<{ error: unknown; ref?: string }>;
}

function formatFee(fee: number) {
  if (fee === 0) return 'Gratuit';
  return `${fee.toLocaleString('fr-FR')} Ariary`;
}

const FORM_FIELDS: Record<string, { label: string; type: string; placeholder: string; required: boolean }[]> = {
  default: [
    { label: 'Nom complet du demandeur', type: 'text', placeholder: 'Jean Rakoto', required: true },
    { label: 'Numéro CIN', type: 'text', placeholder: 'XXX XXX XXX XXX', required: true },
    { label: 'Date de naissance', type: 'date', placeholder: '', required: true },
    { label: 'Adresse actuelle', type: 'text', placeholder: 'Rue des Baobabs, Antananarivo', required: true },
    { label: 'Téléphone', type: 'tel', placeholder: '+261 XX XXX XX XX', required: true },
    { label: 'Motif de la demande', type: 'textarea', placeholder: 'Précisez le motif de votre demande...', required: false },
  ],
  'birth-certificate': [
    { label: 'Prénom de la personne concernée', type: 'text', placeholder: 'Jean', required: true },
    { label: 'Nom de famille', type: 'text', placeholder: 'Rakoto', required: true },
    { label: 'Date de naissance', type: 'date', placeholder: '', required: true },
    { label: 'Lieu de naissance (commune)', type: 'text', placeholder: 'Antananarivo', required: true },
    { label: 'Nom du père', type: 'text', placeholder: 'Pierre Rakoto', required: false },
    { label: 'Nom de la mère', type: 'text', placeholder: 'Marie Rabe', required: false },
    { label: 'Nombre de copies souhaitées', type: 'number', placeholder: '1', required: true },
    { label: 'Usage prévu (visa, mariage, etc.)', type: 'text', placeholder: 'Demande de visa', required: true },
  ],
  'death-certificate': [
    { label: 'Nom complet du défunt', type: 'text', placeholder: 'Jean Rakoto', required: true },
    { label: 'Date de décès', type: 'date', placeholder: '', required: true },
    { label: 'Lieu de décès (commune)', type: 'text', placeholder: 'Antananarivo', required: true },
    { label: 'Nom du déclarant', type: 'text', placeholder: 'Marie Rabe', required: true },
    { label: 'Lien de parenté avec le défunt', type: 'text', placeholder: 'Épouse, fils, fille...', required: true },
    { label: 'Numéro CIN du déclarant', type: 'text', placeholder: 'XXX XXX XXX XXX', required: true },
    { label: 'Nombre de copies souhaitées', type: 'number', placeholder: '1', required: true },
    { label: 'Usage prévu (succession, assurance, etc.)', type: 'text', placeholder: 'Démarches successorales', required: true },
  ],
  'divorce-certificate': [
    { label: 'Nom complet (1er ex-époux)', type: 'text', placeholder: 'Jean Rakoto', required: true },
    { label: 'Nom complet (2ème ex-époux)', type: 'text', placeholder: 'Marie Rabe', required: true },
    { label: 'Date du jugement de divorce', type: 'date', placeholder: '', required: true },
    { label: 'Numéro du jugement', type: 'text', placeholder: 'N° Tribunal...', required: true },
    { label: 'Tribunal ayant prononcé le divorce', type: 'text', placeholder: 'Tribunal de Première Instance d\'Antananarivo', required: true },
    { label: 'Usage prévu', type: 'text', placeholder: 'Remariage, visa, etc.', required: true },
  ],
  'single-status': [
    { label: 'Nom complet', type: 'text', placeholder: 'Jean Rakoto', required: true },
    { label: 'Date de naissance', type: 'date', placeholder: '', required: true },
    { label: 'Lieu de naissance', type: 'text', placeholder: 'Antananarivo', required: true },
    { label: 'Numéro CIN', type: 'text', placeholder: 'XXX XXX XXX XXX', required: true },
    { label: 'Adresse actuelle', type: 'text', placeholder: 'Rue des Baobabs, Antananarivo', required: true },
    { label: 'Usage prévu', type: 'text', placeholder: 'Mariage, ambassade, etc.', required: true },
  ],
  'civil-marriage': [
    { label: 'Nom complet (futur époux)', type: 'text', placeholder: 'Jean Rakoto', required: true },
    { label: 'Date de naissance (futur époux)', type: 'date', placeholder: '', required: true },
    { label: 'Nom complet (future épouse)', type: 'text', placeholder: 'Marie Rabe', required: true },
    { label: 'Date de naissance (future épouse)', type: 'date', placeholder: '', required: true },
    { label: 'Date de mariage souhaitée', type: 'date', placeholder: '', required: true },
    { label: 'Commune de mariage', type: 'text', placeholder: 'Antananarivo I', required: true },
    { label: 'Nom du 1er témoin', type: 'text', placeholder: 'Pierre Andriantsoa', required: true },
    { label: 'Nom du 2ème témoin', type: 'text', placeholder: 'Lucie Rasoa', required: true },
  ],
  'national-id': [
    { label: 'Nom complet', type: 'text', placeholder: 'Jean Rakoto', required: true },
    { label: 'Date de naissance', type: 'date', placeholder: '', required: true },
    { label: 'Lieu de naissance', type: 'text', placeholder: 'Antananarivo', required: true },
    { label: 'Adresse actuelle', type: 'text', placeholder: 'Rue des Baobabs, Antananarivo', required: true },
    { label: 'Téléphone', type: 'tel', placeholder: '+261 XX XXX XX XX', required: true },
    { label: 'Type de demande', type: 'select', placeholder: '', required: true },
  ],
  'passport': [
    { label: 'Nom de famille', type: 'text', placeholder: 'Rakoto', required: true },
    { label: 'Prénoms', type: 'text', placeholder: 'Jean Pierre', required: true },
    { label: 'Date de naissance', type: 'date', placeholder: '', required: true },
    { label: 'Lieu de naissance', type: 'text', placeholder: 'Antananarivo', required: true },
    { label: 'Numéro CIN', type: 'text', placeholder: 'XXX XXX XXX XXX', required: true },
    { label: 'Type de demande', type: 'select', placeholder: '', required: true },
    { label: 'Motif du voyage', type: 'text', placeholder: 'Tourisme, études, travail...', required: true },
  ],
  'visa': [
    { label: 'Nom de famille', type: 'text', placeholder: 'Smith', required: true },
    { label: 'Prénoms', type: 'text', placeholder: 'John William', required: true },
    { label: 'Nationalité', type: 'text', placeholder: 'Française, Américaine...', required: true },
    { label: 'Numéro de passeport', type: 'text', placeholder: 'AB123456', required: true },
    { label: 'Date d\'expiration du passeport', type: 'date', placeholder: '', required: true },
    { label: 'Date d\'arrivée prévue', type: 'date', placeholder: '', required: true },
    { label: 'Durée du séjour (jours)', type: 'number', placeholder: '30', required: true },
    { label: 'Type de visa', type: 'select', placeholder: '', required: true },
    { label: 'Adresse d\'hébergement à Madagascar', type: 'text', placeholder: 'Hôtel, famille, adresse...', required: true },
    { label: 'Motif de la visite', type: 'textarea', placeholder: 'Tourisme, affaires, famille...', required: true },
  ],
  'residence-certificate': [
    { label: 'Nom complet', type: 'text', placeholder: 'Jean Rakoto', required: true },
    { label: 'Numéro CIN', type: 'text', placeholder: 'XXX XXX XXX XXX', required: true },
    { label: 'Adresse complète', type: 'text', placeholder: 'Lot XX, Rue des Baobabs, Antananarivo', required: true },
    { label: 'Commune', type: 'text', placeholder: 'Antananarivo I', required: true },
    { label: 'Durée de résidence à cette adresse', type: 'text', placeholder: '3 ans', required: true },
    { label: 'Usage prévu', type: 'text', placeholder: 'Emploi, banque, école...', required: true },
  ],
  'nationality-certificate': [
    { label: 'Nom complet', type: 'text', placeholder: 'Jean Rakoto', required: true },
    { label: 'Date de naissance', type: 'date', placeholder: '', required: true },
    { label: 'Lieu de naissance', type: 'text', placeholder: 'Antananarivo', required: true },
    { label: 'Numéro CIN', type: 'text', placeholder: 'XXX XXX XXX XXX', required: true },
    { label: 'Nom du père', type: 'text', placeholder: 'Pierre Rakoto', required: true },
    { label: 'Nom de la mère', type: 'text', placeholder: 'Marie Rabe', required: true },
    { label: 'Usage prévu', type: 'text', placeholder: 'Visa, emploi à l\'étranger...', required: true },
  ],
  'residence-permit': [
    { label: 'Nom de famille', type: 'text', placeholder: 'Smith', required: true },
    { label: 'Prénoms', type: 'text', placeholder: 'John William', required: true },
    { label: 'Nationalité', type: 'text', placeholder: 'Française, Américaine...', required: true },
    { label: 'Numéro de passeport', type: 'text', placeholder: 'AB123456', required: true },
    { label: 'Date d\'arrivée à Madagascar', type: 'date', placeholder: '', required: true },
    { label: 'Adresse actuelle à Madagascar', type: 'text', placeholder: 'Antananarivo', required: true },
    { label: 'Motif de résidence', type: 'select', placeholder: '', required: true },
    { label: 'Employeur ou raison sociale (si applicable)', type: 'text', placeholder: 'Société XYZ', required: false },
  ],
  'document-legalization': [
    { label: 'Nature du document à légaliser', type: 'text', placeholder: 'Acte de naissance, procuration...', required: true },
    { label: 'Nom du signataire du document', type: 'text', placeholder: 'Jean Rakoto', required: true },
    { label: 'Numéro CIN du signataire', type: 'text', placeholder: 'XXX XXX XXX XXX', required: true },
    { label: 'Destination du document', type: 'text', placeholder: 'France, Maroc, usage local...', required: true },
    { label: 'Nombre de copies à légaliser', type: 'number', placeholder: '1', required: true },
    { label: 'Précisions supplémentaires', type: 'textarea', placeholder: '', required: false },
  ],
  'apostille': [
    { label: 'Nature du document public', type: 'text', placeholder: 'Acte de naissance, diplôme, jugement...', required: true },
    { label: 'Nom du titulaire du document', type: 'text', placeholder: 'Jean Rakoto', required: true },
    { label: 'Numéro CIN', type: 'text', placeholder: 'XXX XXX XXX XXX', required: true },
    { label: 'Pays de destination', type: 'text', placeholder: 'France, Canada, Allemagne...', required: true },
    { label: 'Usage du document à l\'étranger', type: 'text', placeholder: 'Études, emploi, mariage...', required: true },
    { label: 'Nombre d\'exemplaires', type: 'number', placeholder: '1', required: true },
  ],
  'criminal-record': [
    { label: 'Nom complet', type: 'text', placeholder: 'Jean Rakoto', required: true },
    { label: 'Date de naissance', type: 'date', placeholder: '', required: true },
    { label: 'Lieu de naissance', type: 'text', placeholder: 'Antananarivo', required: true },
    { label: 'Numéro CIN', type: 'text', placeholder: 'XXX XXX XXX XXX', required: true },
    { label: 'Bulletin requis', type: 'select', placeholder: '', required: true },
    { label: 'Usage prévu', type: 'text', placeholder: 'Emploi, visa, concours...', required: true },
  ],
  'tax-declaration': [
    { label: 'Numéro d\'Identification Fiscale (NIF)', type: 'text', placeholder: 'XXXXXXXXX', required: true },
    { label: 'Raison sociale ou nom', type: 'text', placeholder: 'Jean Rakoto / Société XYZ', required: true },
    { label: 'Période de déclaration (Année)', type: 'number', placeholder: '2034', required: true },
    { label: 'Chiffre d\'affaires (Ariary)', type: 'number', placeholder: '0', required: true },
    { label: 'Charges déductibles (Ariary)', type: 'number', placeholder: '0', required: true },
    { label: 'Commentaires supplémentaires', type: 'textarea', placeholder: '', required: false },
  ],
  'nif-registration': [
    { label: 'Nom complet ou raison sociale', type: 'text', placeholder: 'Jean Rakoto / SARL XYZ', required: true },
    { label: 'Type de contribuable', type: 'select', placeholder: '', required: true },
    { label: 'Adresse du domicile ou siège social', type: 'text', placeholder: 'Antananarivo', required: true },
    { label: 'Téléphone', type: 'tel', placeholder: '+261 XX XXX XX XX', required: true },
    { label: 'Activité principale', type: 'text', placeholder: 'Commerce, agriculture, services...', required: true },
  ],
  'diploma-request': [
    { label: 'Nom complet', type: 'text', placeholder: 'Jean Rakoto', required: true },
    { label: 'Type de diplôme', type: 'select', placeholder: '', required: true },
    { label: 'Année d\'obtention', type: 'number', placeholder: '2030', required: true },
    { label: 'Établissement', type: 'text', placeholder: 'Université d\'Antananarivo', required: true },
    { label: 'Numéro de matricule étudiant', type: 'text', placeholder: 'XXXXXX', required: true },
    { label: 'Motif (original ou duplicata)', type: 'select', placeholder: '', required: true },
  ],
  'diploma-equivalence': [
    { label: 'Nom complet', type: 'text', placeholder: 'Jean Rakoto', required: true },
    { label: 'Pays où le diplôme a été obtenu', type: 'text', placeholder: 'France, Maroc, États-Unis...', required: true },
    { label: 'Nom de l\'université ou école', type: 'text', placeholder: 'Université Paris-Saclay', required: true },
    { label: 'Intitulé du diplôme', type: 'text', placeholder: 'Master en Informatique', required: true },
    { label: 'Année d\'obtention', type: 'number', placeholder: '2030', required: true },
    { label: 'Domaine de spécialisation', type: 'text', placeholder: 'Sciences, Droit, Médecine...', required: true },
    { label: 'Usage de l\'équivalence', type: 'text', placeholder: 'Emploi, poursuite d\'études...', required: true },
  ],
  'scholarship': [
    { label: 'Nom complet', type: 'text', placeholder: 'Jean Rakoto', required: true },
    { label: 'Date de naissance', type: 'date', placeholder: '', required: true },
    { label: 'Niveau d\'études actuel', type: 'text', placeholder: 'Licence 3, Master 1...', required: true },
    { label: 'Établissement actuel', type: 'text', placeholder: 'Université d\'Antananarivo', required: true },
    { label: 'Filière', type: 'text', placeholder: 'Droit, Médecine, Informatique...', required: true },
    { label: 'Pays/établissement de destination', type: 'text', placeholder: 'Université Paris 1, France', required: false },
    { label: 'Moyenne générale', type: 'text', placeholder: '15.5/20', required: true },
    { label: 'Lettre de motivation', type: 'textarea', placeholder: 'Expliquez votre projet académique...', required: true },
  ],
  'land-title': [
    { label: 'Nom complet du demandeur', type: 'text', placeholder: 'Jean Rakoto', required: true },
    { label: 'Numéro CIN', type: 'text', placeholder: 'XXX XXX XXX XXX', required: true },
    { label: 'Localisation du terrain (commune)', type: 'text', placeholder: 'Ambohimangakely', required: true },
    { label: 'Surface approximative (m²)', type: 'number', placeholder: '500', required: true },
    { label: 'Type de demande', type: 'select', placeholder: '', required: true },
    { label: 'Description des limites du terrain', type: 'textarea', placeholder: 'Au nord: ..., au sud: ...', required: true },
  ],
  'business-registration': [
    { label: 'Raison sociale', type: 'text', placeholder: 'SARL XYZ Madagascar', required: true },
    { label: 'Forme juridique', type: 'select', placeholder: '', required: true },
    { label: 'Nom du ou des gérants', type: 'text', placeholder: 'Jean Rakoto', required: true },
    { label: 'Numéro CIN du gérant principal', type: 'text', placeholder: 'XXX XXX XXX XXX', required: true },
    { label: 'Adresse du siège social', type: 'text', placeholder: 'Antananarivo', required: true },
    { label: 'Capital social (Ariary)', type: 'number', placeholder: '2000000', required: true },
    { label: 'Activité principale', type: 'text', placeholder: 'Commerce de détail, consulting...', required: true },
    { label: 'Téléphone professionnel', type: 'tel', placeholder: '+261 XX XXX XX XX', required: true },
  ],
  'work-permit': [
    { label: 'Nom de famille', type: 'text', placeholder: 'Smith', required: true },
    { label: 'Prénoms', type: 'text', placeholder: 'John William', required: true },
    { label: 'Nationalité', type: 'text', placeholder: 'Française, Américaine...', required: true },
    { label: 'Numéro de passeport', type: 'text', placeholder: 'AB123456', required: true },
    { label: 'Nom de l\'employeur', type: 'text', placeholder: 'Société XYZ Madagascar', required: true },
    { label: 'Poste occupé', type: 'text', placeholder: 'Directeur Technique, Ingénieur...', required: true },
    { label: 'Date de début du contrat', type: 'date', placeholder: '', required: true },
    { label: 'Durée du contrat', type: 'text', placeholder: '1 an, CDI, CDD 6 mois...', required: true },
    { label: 'Salaire mensuel brut (Ariary)', type: 'number', placeholder: '0', required: true },
  ],
  'social-aid': [
    { label: 'Nom complet', type: 'text', placeholder: 'Jean Rakoto', required: true },
    { label: 'Date de naissance', type: 'date', placeholder: '', required: true },
    { label: 'Numéro CIN', type: 'text', placeholder: 'XXX XXX XXX XXX', required: true },
    { label: 'Adresse', type: 'text', placeholder: 'Antananarivo', required: true },
    { label: 'Situation familiale', type: 'select', placeholder: '', required: true },
    { label: 'Nombre de personnes à charge', type: 'number', placeholder: '0', required: true },
    { label: 'Revenu mensuel du foyer (Ariary)', type: 'number', placeholder: '0', required: true },
    { label: 'Type d\'aide sollicitée', type: 'textarea', placeholder: 'Décrivez votre situation et le type d\'aide souhaitée...', required: true },
  ],
  'medical-certificate': [
    { label: 'Nom complet', type: 'text', placeholder: 'Jean Rakoto', required: true },
    { label: 'Date de naissance', type: 'date', placeholder: '', required: true },
    { label: 'Numéro CIN', type: 'text', placeholder: 'XXX XXX XXX XXX', required: true },
    { label: 'Établissement de santé choisi', type: 'text', placeholder: 'Centre de Santé de Base Antananarivo', required: true },
    { label: 'Usage du certificat', type: 'select', placeholder: '', required: true },
    { label: 'Précisions médicales (si applicable)', type: 'textarea', placeholder: 'Antécédents médicaux pertinents...', required: false },
  ],
  'cnaps-registration': [
    { label: 'Nom complet de l\'employé', type: 'text', placeholder: 'Jean Rakoto', required: true },
    { label: 'Date de naissance', type: 'date', placeholder: '', required: true },
    { label: 'Numéro CIN', type: 'text', placeholder: 'XXX XXX XXX XXX', required: true },
    { label: 'Nom de l\'employeur', type: 'text', placeholder: 'Société XYZ Madagascar', required: true },
    { label: 'NIF de l\'employeur', type: 'text', placeholder: 'XXXXXXXXX', required: true },
    { label: 'Date d\'embauche', type: 'date', placeholder: '', required: true },
    { label: 'Salaire mensuel brut (Ariary)', type: 'number', placeholder: '0', required: true },
  ],
  'drivers-license': [
    { label: 'Nom complet', type: 'text', placeholder: 'Jean Rakoto', required: true },
    { label: 'Date de naissance', type: 'date', placeholder: '', required: true },
    { label: 'Numéro CIN', type: 'text', placeholder: 'XXX XXX XXX XXX', required: true },
    { label: 'Catégorie de permis', type: 'select', placeholder: '', required: true },
    { label: 'Type de demande', type: 'select', placeholder: '', required: true },
    { label: 'Numéro de l\'ancien permis (si renouvellement)', type: 'text', placeholder: 'XXXXXXXXX', required: false },
  ],
  'vehicle-registration': [
    { label: 'Nom complet du propriétaire', type: 'text', placeholder: 'Jean Rakoto', required: true },
    { label: 'Numéro CIN', type: 'text', placeholder: 'XXX XXX XXX XXX', required: true },
    { label: 'Marque du véhicule', type: 'text', placeholder: 'Toyota, Renault...', required: true },
    { label: 'Modèle', type: 'text', placeholder: 'Hilux, Clio...', required: true },
    { label: 'Année de fabrication', type: 'number', placeholder: '2030', required: true },
    { label: 'Numéro de châssis (VIN)', type: 'text', placeholder: 'XXXXXXXXXXXXXXXXX', required: true },
    { label: 'Type de demande', type: 'select', placeholder: '', required: true },
  ],
};

const SELECT_OPTIONS: Record<string, Record<string, string[]>> = {
  'national-id': { 'Type de demande': ['Première demande', 'Renouvellement', 'Remplacement (perte/vol)'] },
  'passport': { 'Type de demande': ['Première demande', 'Renouvellement', 'Remplacement (perte/vol)'] },
  'visa': { 'Type de visa': ['Visa tourisme', 'Visa affaires', 'Visa famille', 'Visa études', 'Visa transit', 'Visa travail'] },
  'residence-permit': { 'Motif de résidence': ['Travail salarié', 'Investissement', 'Famille', 'Études', 'Retraite'] },
  'criminal-record': { 'Bulletin requis': ['Bulletin n°1', 'Bulletin n°2', 'Bulletin n°3'] },
  'diploma-request': {
    'Type de diplôme': ['BEPC', 'Baccalauréat', 'Licence', 'Master', 'Doctorat', 'BTS', 'Certificat professionnel'],
    'Motif (original ou duplicata)': ['Obtention de l\'original', 'Duplicata (perte)', 'Copie certifiée conforme'],
  },
  'nif-registration': { 'Type de contribuable': ['Personne physique', 'SARL', 'SA', 'Association', 'ONG', 'Entreprise individuelle'] },
  'land-title': { 'Type de demande': ['Première immatriculation', 'Mutation / Transfert', 'Duplicata', 'Mise à jour cadastrale'] },
  'business-registration': { 'Forme juridique': ['SARL', 'SA', 'Entreprise individuelle', 'Société en nom collectif', 'Coopérative', 'Association'] },
  'medical-certificate': { 'Usage du certificat': ['Emploi / Concours', 'Visa / Ambassade', 'Sport / Compétition', 'Études', 'Examen médical annuel'] },
  'drivers-license': {
    'Catégorie de permis': ['Catégorie A (moto)', 'Catégorie B (voiture)', 'Catégorie C (poids lourd)', 'Catégorie D (bus)', 'Catégorie BE', 'Catégorie CE'],
    'Type de demande': ['Première demande', 'Renouvellement', 'Remplacement (perte/vol)', 'Conversion (permis étranger)'],
  },
  'vehicle-registration': { 'Type de demande': ['Première immatriculation', 'Transfert de propriété', 'Duplicata', 'Changement d\'adresse'] },
  'social-aid': { 'Situation familiale': ['Célibataire', 'Marié(e)', 'Veuf/Veuve', 'Divorcé(e)', 'Famille monoparentale'] },
};

function getSelectOptions(serviceSlug: string, fieldLabel: string): string[] {
  return SELECT_OPTIONS[serviceSlug]?.[fieldLabel] || ['Option 1', 'Option 2', 'Option 3'];
}

export function ServiceDetailPage({ service, onBack, onNavigate, onSubmit }: ServiceDetailPageProps) {
  const [step, setStep] = useState<'info' | 'form' | 'success'>('info');
  const [formValues, setFormValues] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [refNumber, setRefNumber] = useState('');

  const meta = CATEGORY_META[service.category] || { label: service.category, color: '#1E3A5F', bg: '#EFF6FF' };
  const fields = FORM_FIELDS[service.slug] || FORM_FIELDS.default;
  const requirements = Array.isArray(service.requirements) ? service.requirements : [];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    const { error, ref } = await onSubmit(service.id, formValues);
    setLoading(false);
    if (error) {
      setError('Une erreur est survenue. Veuillez réessayer.');
    } else {
      setRefNumber(ref || '');
      setStep('success');
    }
  }

  if (step === 'success') {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16 text-center">
        <div className="w-20 h-20 bg-[#ECFDF5] rounded-2xl flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={36} className="text-[#047857]" />
        </div>
        <h2 className="text-2xl font-black text-slate-800 mb-3">Demande soumise avec succès !</h2>
        <p className="text-slate-500 mb-4">
          Votre demande a été enregistrée et transmise aux services compétents.
        </p>
        <div className="bg-[#0F2942] rounded-2xl p-5 mb-8 text-left">
          <p className="text-slate-400 text-xs font-semibold uppercase tracking-wide mb-1">Numéro de référence</p>
          <p className="text-white text-xl font-black font-mono">{refNumber}</p>
          <p className="text-slate-400 text-xs mt-2">Conservez ce numéro pour suivre votre demande.</p>
        </div>
        <div className="bg-slate-50 rounded-2xl p-5 mb-8 text-left space-y-3">
          <p className="text-sm font-semibold text-slate-700">Prochaines étapes :</p>
          {[
            'Votre dossier sera examiné dans les 24-48h ouvrables',
            `Délai de traitement estimé : ${service.processing_days} jour${service.processing_days > 1 ? 's' : ''} ouvrables`,
            'Vous recevrez une notification à chaque changement de statut',
            'Consultez la rubrique "Mes demandes" pour suivre l\'avancement',
          ].map((step, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-[#007F3B]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-[#007F3B] text-xs font-bold">{i + 1}</span>
              </div>
              <p className="text-slate-600 text-sm">{step}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => onNavigate('applications')}
            className="flex items-center justify-center gap-2 bg-[#007F3B] text-white font-semibold px-6 py-3 rounded-xl hover:bg-[#005A2B] transition-colors"
          >
            Voir mes demandes <ChevronRight size={14} />
          </button>
          <button
            onClick={() => onNavigate('services')}
            className="flex items-center justify-center gap-2 border border-slate-200 text-slate-600 font-semibold px-6 py-3 rounded-xl hover:bg-slate-50 transition-colors"
          >
            Retour aux services
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-slate-500 hover:text-slate-800 mb-6 transition-colors text-sm font-medium"
      >
        <ArrowLeft size={16} />
        Retour aux services
      </button>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden mb-6">
            <div className="p-6 border-b border-slate-50" style={{ background: `linear-gradient(135deg, ${meta.bg} 0%, white 100%)` }}>
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm" style={{ backgroundColor: meta.bg, border: `2px solid ${meta.color}20` }}>
                  <FileText size={24} style={{ color: meta.color }} />
                </div>
                <div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full mb-2 inline-block" style={{ color: meta.color, backgroundColor: meta.bg }}>
                    {meta.label}
                  </span>
                  <h1 className="text-xl font-black text-slate-800">{service.title_fr || service.title}</h1>
                </div>
              </div>
            </div>
            <div className="p-6">
              <p className="text-slate-600 leading-relaxed mb-6">
                {service.description_fr || service.description || 'Aucune description disponible.'}
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <Clock size={14} className="text-[#007F3B]" />
                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Délai</span>
                  </div>
                  <p className="text-slate-800 font-bold">{service.processing_days} jour{service.processing_days > 1 ? 's' : ''} ouvrables</p>
                </div>
                <div className="bg-slate-50 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <CreditCard size={14} className="text-[#007F3B]" />
                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Frais</span>
                  </div>
                  <p className="text-slate-800 font-bold">{formatFee(service.fee)}</p>
                </div>
              </div>
            </div>
          </div>

          {step === 'info' && requirements.length > 0 && (
            <div className="bg-white border border-slate-100 rounded-2xl p-6 mb-6">
              <h2 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                <AlertCircle size={16} className="text-amber-500" />
                Documents requis
              </h2>
              <ul className="space-y-2">
                {requirements.map((req: string, i: number) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-600">
                    <div className="w-5 h-5 rounded-full bg-[#007F3B]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle size={12} className="text-[#007F3B]" />
                    </div>
                    {req}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {step === 'form' && (
            <form onSubmit={handleSubmit} className="bg-white border border-slate-100 rounded-2xl p-6">
              <h2 className="font-bold text-slate-800 mb-6">Formulaire de demande</h2>
              {error && (
                <div className="flex items-center gap-3 p-3 bg-red-50 border border-red-100 rounded-xl mb-5">
                  <AlertCircle size={15} className="text-red-500 flex-shrink-0" />
                  <p className="text-sm text-red-600">{error}</p>
                </div>
              )}
              <div className="space-y-5">
                {fields.map((field, i) => (
                  <div key={i}>
                    <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-2">
                      {field.label}
                      {field.required && <span className="text-red-400 ml-1">*</span>}
                    </label>
                    {field.type === 'textarea' ? (
                      <textarea
                        rows={3}
                        value={formValues[field.label] || ''}
                        onChange={e => setFormValues(prev => ({ ...prev, [field.label]: e.target.value }))}
                        placeholder={field.placeholder}
                        required={field.required}
                        className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-[#007F3B]/20 focus:border-[#007F3B] transition-all resize-none"
                      />
                    ) : field.type === 'select' ? (
                      <select
                        value={formValues[field.label] || ''}
                        onChange={e => setFormValues(prev => ({ ...prev, [field.label]: e.target.value }))}
                        required={field.required}
                        className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#007F3B]/20 focus:border-[#007F3B] transition-all"
                      >
                        <option value="">Sélectionner...</option>
                        {getSelectOptions(service.slug, field.label).map(opt => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    ) : (
                      <input
                        type={field.type}
                        value={formValues[field.label] || ''}
                        onChange={e => setFormValues(prev => ({ ...prev, [field.label]: e.target.value }))}
                        placeholder={field.placeholder}
                        required={field.required}
                        className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-[#007F3B]/20 focus:border-[#007F3B] transition-all"
                      />
                    )}
                  </div>
                ))}
              </div>
              <div className="flex gap-3 mt-8">
                <button
                  type="button"
                  onClick={() => setStep('info')}
                  className="flex-1 py-3 rounded-xl border border-slate-200 text-slate-600 font-semibold text-sm hover:bg-slate-50 transition-colors"
                >
                  Retour
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 py-3 rounded-xl bg-[#007F3B] text-white font-semibold text-sm hover:bg-[#005A2B] transition-colors flex items-center justify-center gap-2 disabled:opacity-60 shadow-lg shadow-[#007F3B]/20"
                >
                  {loading ? <LoadingSpinner size="sm" color="white" /> : (
                    <>
                      <Send size={15} />
                      Soumettre ma demande
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>

        <div className="space-y-4">
          {step === 'info' && (
            <button
              onClick={() => setStep('form')}
              className="w-full py-4 bg-[#007F3B] hover:bg-[#005A2B] text-white font-bold rounded-2xl transition-all duration-200 flex items-center justify-center gap-2 shadow-xl shadow-[#007F3B]/25 group text-sm"
            >
              Commencer la demande
              <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          )}

          <div className="bg-[#0F2942] rounded-2xl p-5">
            <p className="text-white font-bold text-sm mb-3">Informations clés</p>
            <div className="space-y-3 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <CheckCircle size={13} className="text-[#4ADE80] flex-shrink-0" />
                <span>Traitement {service.processing_days}j ouvrables</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle size={13} className="text-[#4ADE80] flex-shrink-0" />
                <span>Paiement : {formatFee(service.fee)}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle size={13} className="text-[#4ADE80] flex-shrink-0" />
                <span>Suivi en temps réel</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle size={13} className="text-[#4ADE80] flex-shrink-0" />
                <span>Notification par email/SMS</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle size={13} className="text-[#4ADE80] flex-shrink-0" />
                <span>Document officiel certifié</span>
              </div>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-100 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-2">
              <AlertCircle size={14} className="text-amber-600" />
              <p className="text-amber-800 font-semibold text-sm">Avant de commencer</p>
            </div>
            <p className="text-amber-700 text-xs leading-relaxed">
              Assurez-vous d'avoir tous les documents requis numérisés (scan ou photo claire) avant de remplir le formulaire.
            </p>
          </div>

          <div className="bg-white border border-slate-100 rounded-2xl p-5">
            <p className="text-slate-700 font-semibold text-sm mb-3">Besoin d'aide ?</p>
            <p className="text-slate-500 text-xs mb-3">Contactez notre support disponible du lundi au vendredi, 8h–17h.</p>
            <div className="space-y-2">
              <a href="tel:+261202212345" className="flex items-center gap-2 text-xs text-[#007F3B] font-medium hover:underline">
                📞 +261 20 22 123 45
              </a>
              <a href="mailto:support@gov.mg" className="flex items-center gap-2 text-xs text-[#007F3B] font-medium hover:underline">
                ✉️ support@gov.mg
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
