export interface Profile {
  id: string;
  full_name: string;
  date_of_birth: string | null;
  national_id: string | null;
  phone: string;
  address: string;
  region: string;
  avatar_url: string;
  is_verified: boolean;
  created_at: string;
  updated_at: string;
}

export interface Service {
  id: string;
  slug: string;
  title: string;
  title_fr: string;
  description: string;
  description_fr: string;
  category: string;
  icon: string;
  processing_days: number;
  fee: number;
  requirements: string[];
  is_active: boolean;
  created_at: string;
}

export interface Application {
  id: string;
  service_id: string;
  user_id: string;
  status: 'pending' | 'under_review' | 'approved' | 'rejected' | 'completed';
  reference_number: string;
  submitted_at: string;
  updated_at: string;
  notes: string;
  admin_notes: string;
  form_data: Record<string, unknown>;
  service?: Service;
}

export interface ApplicationDocument {
  id: string;
  application_id: string;
  user_id: string;
  document_name: string;
  document_type: string;
  file_url: string;
  uploaded_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  is_read: boolean;
  created_at: string;
}

export interface AdminRole {
  id: string;
  user_id: string;
  role: 'super_admin' | 'manager' | 'agent' | 'viewer';
  department: string;
  full_name: string;
  is_active: boolean;
  created_at: string;
}

export interface AdminApplication extends Application {
  profile?: Profile;
}

export type Page =
  | 'landing'
  | 'auth'
  | 'dashboard'
  | 'services'
  | 'service-detail'
  | 'applications'
  | 'tracking'
  | 'profile'
  | 'notifications';

export type AdminPage =
  | 'admin-dashboard'
  | 'admin-applications'
  | 'admin-application-detail'
  | 'admin-citizens'
  | 'admin-services'
  | 'admin-reports';

export type AuthMode = 'login' | 'register';

export const ROLE_META: Record<AdminRole['role'], { label: string; color: string; bg: string }> = {
  super_admin: { label: 'Super Admin', color: '#7C3AED', bg: '#F5F3FF' },
  manager: { label: 'Manager', color: '#047857', bg: '#ECFDF5' },
  agent: { label: 'Agent', color: '#1D4ED8', bg: '#EFF6FF' },
  viewer: { label: 'Observateur', color: '#64748B', bg: '#F8FAFC' },
};

export const DEPARTMENT_META: Record<string, { label: string; color: string }> = {
  civil: { label: 'État Civil', color: '#1E3A5F' },
  identity: { label: 'Identité & Passeports', color: '#047857' },
  finance: { label: 'Finances & Fiscalité', color: '#B45309' },
  education: { label: 'Éducation', color: '#1D4ED8' },
  justice: { label: 'Justice', color: '#DC2626' },
  economy: { label: 'Économie & Entreprises', color: '#7C3AED' },
  transport: { label: 'Transport', color: '#D97706' },
  social: { label: 'Services Sociaux', color: '#0891B2' },
  general: { label: 'Général', color: '#64748B' },
};

export const CATEGORY_META: Record<string, { label: string; labelMg: string; color: string; bg: string }> = {
  civil: {
    label: 'État Civil',
    labelMg: 'Fananana Sivily',
    color: '#1E3A5F',
    bg: '#EFF6FF',
  },
  identity: {
    label: 'Identité',
    labelMg: 'Fanondroana',
    color: '#047857',
    bg: '#ECFDF5',
  },
  finance: {
    label: 'Fiscalité',
    labelMg: 'Hetra',
    color: '#B45309',
    bg: '#FFFBEB',
  },
  education: {
    label: 'Éducation',
    labelMg: 'Fampianarana',
    color: '#1D4ED8',
    bg: '#EFF6FF',
  },
  economy: {
    label: 'Entreprise',
    labelMg: 'Orinasa',
    color: '#7C3AED',
    bg: '#F5F3FF',
  },
  property: {
    label: 'Foncier',
    labelMg: 'Tany',
    color: '#92400E',
    bg: '#FEF3C7',
  },
  justice: {
    label: 'Justice',
    labelMg: 'Fitsarana',
    color: '#DC2626',
    bg: '#FEF2F2',
  },
  social: {
    label: 'Social',
    labelMg: 'Ara-tsosialy',
    color: '#0891B2',
    bg: '#ECFEFF',
  },
  transport: {
    label: 'Transport',
    labelMg: 'Fitaterana',
    color: '#D97706',
    bg: '#FFFBEB',
  },
};

export const STATUS_META: Record<Application['status'], { label: string; color: string; bg: string }> = {
  pending: { label: 'En attente', color: '#B45309', bg: '#FFFBEB' },
  under_review: { label: 'En révision', color: '#1D4ED8', bg: '#EFF6FF' },
  approved: { label: 'Approuvée', color: '#047857', bg: '#ECFDF5' },
  completed: { label: 'Complétée', color: '#064E3B', bg: '#D1FAE5' },
  rejected: { label: 'Rejetée', color: '#DC2626', bg: '#FEF2F2' },
};
