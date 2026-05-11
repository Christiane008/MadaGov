/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState } from 'react';
import {
  ArrowLeft, User, FileText, Calendar, Hash, Clock, CreditCard,
  CheckCircle, XCircle, AlertCircle, MessageSquare, Send, ChevronDown
} from 'lucide-react';
import { AdminApplication, AdminPage, STATUS_META, CATEGORY_META, AdminRole } from '../../types';
import { Badge } from '../../components/ui/Badge';
import { LoadingSpinner } from '../../components/ui/LoadingSpinner';

interface AdminApplicationDetailProps {
  application: AdminApplication;
  adminRole: AdminRole;
  onNavigate: (page: AdminPage) => void;
  onUpdateStatus: (id: string, status: string, notes: string, userId: string, serviceTitle: string, ref: string) => Promise<{ error: unknown }>;
}

const STATUS_TRANSITIONS: Record<string, { label: string; value: string; color: string; icon: typeof CheckCircle }[]> = {
  pending: [
    { label: 'Mettre en révision', value: 'under_review', color: '#1D4ED8', icon: Clock },
    { label: 'Rejeter', value: 'rejected', color: '#DC2626', icon: XCircle },
  ],
  under_review: [
    { label: 'Approuver', value: 'approved', color: '#047857', icon: CheckCircle },
    { label: 'Rejeter', value: 'rejected', color: '#DC2626', icon: XCircle },
  ],
  approved: [
    { label: 'Marquer comme complété', value: 'completed', color: '#064E3B', icon: CheckCircle },
    { label: 'Rejeter', value: 'rejected', color: '#DC2626', icon: XCircle },
  ],
  completed: [],
  rejected: [
    { label: 'Réouvrir (En révision)', value: 'under_review', color: '#1D4ED8', icon: Clock },
  ],
};

export function AdminApplicationDetail({ application, adminRole, onNavigate, onUpdateStatus }: AdminApplicationDetailProps) {
  const [adminNotes, setAdminNotes] = useState(application.admin_notes || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const canEdit = ['super_admin', 'manager', 'agent'].includes(adminRole.role);
  const transitions = STATUS_TRANSITIONS[application.status] || [];
  const statusMeta = STATUS_META[application.status] || STATUS_META.pending;
  const catMeta = CATEGORY_META[application.service?.category || ''] || { label: '—', color: '#64748B', bg: '#F8FAFC' };

  const formData = application.form_data as Record<string, string> || {};

  async function handleAction(newStatus: string) {
    if (newStatus === 'rejected' && !adminNotes.trim()) {
      setError('Un motif de rejet est requis dans les notes administrateur.');
      return;
    }
    setError('');
    setLoading(true);
    const serviceTitle = application.service?.title_fr || application.service?.title || 'Service';
    const { error } = await onUpdateStatus(
      application.id,
      newStatus,
      adminNotes,
      application.user_id,
      serviceTitle,
      application.reference_number
    );
    setLoading(false);
    if (error) {
      setError('Erreur lors de la mise à jour. Veuillez réessayer.');
    } else {
      setSuccess(`Statut mis à jour avec succès.`);
      setTimeout(() => setSuccess(''), 3000);
    }
  }

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <button
        onClick={() => onNavigate('admin-applications')}
        className="flex items-center gap-2 text-slate-500 hover:text-slate-800 mb-6 transition-colors text-sm font-medium"
      >
        <ArrowLeft size={16} />
        Retour aux demandes
      </button>

      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-black text-slate-800">
            {application.service?.title_fr || application.service?.title}
          </h1>
          <div className="flex flex-wrap items-center gap-3 mt-2">
            <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono">
              <Hash size={11} />
              {application.reference_number}
            </div>
            <Badge label={statusMeta.label} color={statusMeta.color} bg={statusMeta.bg} />
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ color: catMeta.color, backgroundColor: catMeta.bg }}>
              {catMeta.label}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Calendar size={12} />
          {new Date(application.submitted_at).toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-3 p-3 bg-red-50 border border-red-100 rounded-xl mb-5">
          <AlertCircle size={15} className="text-red-500 flex-shrink-0" />
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}
      {success && (
        <div className="flex items-center gap-3 p-3 bg-emerald-50 border border-emerald-100 rounded-xl mb-5">
          <CheckCircle size={15} className="text-emerald-600 flex-shrink-0" />
          <p className="text-sm text-emerald-700">{success}</p>
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-5">
          <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-50 bg-slate-50/50 flex items-center gap-2">
              <User size={15} className="text-[#007F3B]" />
              <h2 className="font-bold text-slate-800 text-sm">Informations du citoyen</h2>
            </div>
            <div className="p-5 grid sm:grid-cols-2 gap-4">
              {[
                { label: 'Nom complet', value: application.profile?.full_name || 'N/A' },
                { label: 'CIN', value: application.profile?.national_id || 'Non renseigné', mono: true },
                { label: 'Téléphone', value: application.profile?.phone || 'Non renseigné' },
                { label: 'Adresse', value: application.profile?.address || 'Non renseignée' },
                { label: 'Région', value: application.profile?.region || 'Non renseignée' },
                { label: 'Compte vérifié', value: application.profile?.is_verified ? 'Oui' : 'Non', highlight: application.profile?.is_verified },
              ].map(({ label, value, mono, highlight }) => (
                <div key={label}>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1">{label}</p>
                  <p className={`text-sm font-medium ${highlight ? 'text-emerald-600' : 'text-slate-700'} ${mono ? 'font-mono' : ''}`}>
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-50 bg-slate-50/50 flex items-center gap-2">
              <FileText size={15} className="text-[#007F3B]" />
              <h2 className="font-bold text-slate-800 text-sm">Données du formulaire</h2>
            </div>
            <div className="p-5">
              {Object.keys(formData).length === 0 ? (
                <p className="text-slate-400 text-sm">Aucune donnée de formulaire.</p>
              ) : (
                <div className="grid sm:grid-cols-2 gap-4">
                  {Object.entries(formData).map(([key, value]) => (
                    <div key={key} className="bg-slate-50 rounded-xl p-3">
                      <p className="text-xs font-semibold text-slate-400 mb-1 uppercase tracking-wide">{key}</p>
                      <p className="text-sm text-slate-700 font-medium break-words">{String(value) || '—'}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-50 bg-slate-50/50 flex items-center gap-2">
              <Clock size={15} className="text-[#007F3B]" />
              <h2 className="font-bold text-slate-800 text-sm">Informations du service</h2>
            </div>
            <div className="p-5 space-y-3">
              {[
                { label: 'Service', value: application.service?.title_fr || application.service?.title || 'N/A' },
                { label: 'Délai', value: `${application.service?.processing_days || '—'} jours` },
                { label: 'Frais', value: application.service?.fee === 0 ? 'Gratuit' : `${(application.service?.fee || 0).toLocaleString('fr-FR')} Ar` },
                { label: 'Soumise le', value: new Date(application.submitted_at).toLocaleDateString('fr-FR') },
                { label: 'Mise à jour', value: new Date(application.updated_at).toLocaleDateString('fr-FR') },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-start justify-between gap-2">
                  <span className="text-xs text-slate-400">{label}</span>
                  <span className="text-xs font-semibold text-slate-700 text-right">{value}</span>
                </div>
              ))}
            </div>
          </div>

          {canEdit && (
            <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-50 bg-slate-50/50 flex items-center gap-2">
                <MessageSquare size={15} className="text-[#007F3B]" />
                <h2 className="font-bold text-slate-800 text-sm">Notes administrateur</h2>
              </div>
              <div className="p-5">
                <textarea
                  rows={4}
                  value={adminNotes}
                  onChange={e => setAdminNotes(e.target.value)}
                  placeholder="Notes internes, motif de rejet, instructions... (visible par le citoyen si rejeté)"
                  className="w-full px-3 py-3 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-[#007F3B]/20 focus:border-[#007F3B] transition-all resize-none"
                />
              </div>
            </div>
          )}

          {canEdit && transitions.length > 0 && (
            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide px-1">Actions</p>
              {transitions.map(({ label, value, color, icon: Icon }) => (
                <button
                  key={value}
                  onClick={() => handleAction(value)}
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                  style={{ backgroundColor: `${color}15`, color, border: `1.5px solid ${color}25` }}
                >
                  {loading ? (
                    <LoadingSpinner size="sm" color={color} />
                  ) : (
                    <>
                      <Icon size={15} />
                      {label}
                    </>
                  )}
                </button>
              ))}
            </div>
          )}

          {application.status === 'completed' && (
            <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 text-center">
              <CheckCircle size={24} className="text-emerald-600 mx-auto mb-2" />
              <p className="text-emerald-800 font-bold text-sm">Dossier complété</p>
              <p className="text-emerald-600 text-xs mt-1">Ce dossier a été traité avec succès.</p>
            </div>
          )}

          {!canEdit && (
            <div className="bg-amber-50 border border-amber-100 rounded-xl p-4">
              <div className="flex items-center gap-2">
                <AlertCircle size={14} className="text-amber-600" />
                <p className="text-amber-800 text-xs font-semibold">Accès lecture seule</p>
              </div>
              <p className="text-amber-600 text-xs mt-1">Votre rôle ({adminRole.role}) ne permet pas de modifier les demandes.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
