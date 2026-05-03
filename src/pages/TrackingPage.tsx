import React, { useState } from 'react';
import { Search, FileText, CheckCircle, Clock, AlertCircle, Hash, Calendar } from 'lucide-react';
import { Application, STATUS_META, Page } from '../types';
import { Badge } from '../components/ui/Badge';

interface TrackingPageProps {
  applications: Application[];
  onNavigate: (page: Page) => void;
}

const STATUS_STEPS: Application['status'][] = ['pending', 'under_review', 'approved', 'completed'];

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('fr-FR', {
    day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit'
  });
}

function getStepIndex(status: Application['status']) {
  if (status === 'rejected') return -1;
  return STATUS_STEPS.indexOf(status);
}

export function TrackingPage({ applications, onNavigate }: TrackingPageProps) {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<Application | null>(null);

  const filtered = applications.filter(app => {
    const q = search.toLowerCase();
    return !q || app.reference_number.toLowerCase().includes(q) || (app.service?.title_fr || '').toLowerCase().includes(q);
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-black text-slate-800 mb-1">Suivi de demandes</h1>
        <p className="text-slate-500">Suivez l'avancement de vos dossiers en temps réel.</p>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-4 mb-6">
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Numéro de référence ou nom du service..."
            className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#007F3B]/20 focus:border-[#007F3B] transition-all"
          />
        </div>
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-2 space-y-3">
          {filtered.length === 0 ? (
            <div className="bg-white border border-slate-100 rounded-2xl py-16 text-center">
              <FileText size={32} className="text-slate-200 mx-auto mb-3" />
              <p className="text-slate-400 text-sm">Aucune demande trouvée</p>
            </div>
          ) : filtered.map(app => {
            const meta = STATUS_META[app.status] || STATUS_META.pending;
            const isSelected = selected?.id === app.id;
            return (
              <button
                key={app.id}
                onClick={() => setSelected(isSelected ? null : app)}
                className={`w-full text-left bg-white border rounded-2xl p-4 transition-all duration-200 ${
                  isSelected ? 'border-[#007F3B] shadow-lg shadow-[#007F3B]/10' : 'border-slate-100 hover:border-slate-200 hover:shadow-md'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <p className="text-sm font-bold text-slate-800 line-clamp-1">
                    {app.service?.title_fr || app.service?.title || 'Service'}
                  </p>
                  <Badge label={meta.label} color={meta.color} bg={meta.bg} size="sm" />
                </div>
                <p className="text-xs font-mono text-slate-400">{app.reference_number}</p>
                <p className="text-xs text-slate-400 mt-1">
                  {new Date(app.submitted_at).toLocaleDateString('fr-FR')}
                </p>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-3">
          {selected ? (
            <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden sticky top-24">
              <div className="p-6 border-b border-slate-50 bg-gradient-to-r from-slate-50 to-white">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="font-black text-slate-800 text-lg">
                      {selected.service?.title_fr || selected.service?.title}
                    </h2>
                    <div className="flex items-center gap-1.5 mt-1">
                      <Hash size={12} className="text-slate-400" />
                      <span className="font-mono text-sm text-slate-500">{selected.reference_number}</span>
                    </div>
                  </div>
                  <Badge
                    label={STATUS_META[selected.status]?.label || selected.status}
                    color={STATUS_META[selected.status]?.color || '#1E3A5F'}
                    bg={STATUS_META[selected.status]?.bg || '#EFF6FF'}
                  />
                </div>
              </div>

              <div className="p-6">
                {selected.status === 'rejected' ? (
                  <div className="bg-red-50 border border-red-100 rounded-xl p-4 mb-6">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertCircle size={15} className="text-red-500" />
                      <p className="text-sm font-semibold text-red-700">Demande rejetée</p>
                    </div>
                    <p className="text-xs text-red-600">
                      {selected.admin_notes || 'Votre demande a été rejetée. Veuillez contacter notre support pour plus d\'informations.'}
                    </p>
                  </div>
                ) : (
                  <div className="mb-8">
                    <h3 className="text-sm font-semibold text-slate-700 mb-5">Avancement du dossier</h3>
                    <div className="relative">
                      <div className="absolute top-5 left-5 bottom-5 w-0.5 bg-slate-100" />
                      <div className="space-y-6">
                        {STATUS_STEPS.map((step, index) => {
                          const currentIndex = getStepIndex(selected.status);
                          const isDone = currentIndex >= index;
                          const isCurrent = currentIndex === index;
                          const stepMeta = STATUS_META[step];
                          const labels: Record<Application['status'], string> = {
                            pending: 'Demande reçue',
                            under_review: 'Examen du dossier',
                            approved: 'Dossier approuvé',
                            completed: 'Traitement terminé',
                            rejected: 'Rejetée',
                          };
                          return (
                            <div key={step} className="flex items-start gap-4 relative">
                              <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 z-10 transition-all ${
                                isDone ? 'bg-[#007F3B] shadow-lg shadow-[#007F3B]/25' : 'bg-white border-2 border-slate-200'
                              } ${isCurrent ? 'ring-4 ring-[#007F3B]/20' : ''}`}>
                                {isDone
                                  ? <CheckCircle size={18} className="text-white" />
                                  : <Clock size={18} className="text-slate-300" />
                                }
                              </div>
                              <div className="flex-1 pt-2">
                                <p className={`text-sm font-bold ${isDone ? 'text-slate-800' : 'text-slate-400'}`}>
                                  {labels[step]}
                                </p>
                                {isCurrent && (
                                  <p className="text-xs text-[#007F3B] mt-0.5 font-medium">En cours...</p>
                                )}
                                {step === 'pending' && isDone && (
                                  <p className="text-xs text-slate-400 mt-0.5">{formatDate(selected.submitted_at)}</p>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-slate-700">Détails de la demande</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-slate-50 rounded-xl p-3">
                      <p className="text-xs text-slate-400 mb-1">Soumise le</p>
                      <p className="text-sm font-medium text-slate-700">
                        {new Date(selected.submitted_at).toLocaleDateString('fr-FR')}
                      </p>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-3">
                      <p className="text-xs text-slate-400 mb-1">Dernière mise à jour</p>
                      <p className="text-sm font-medium text-slate-700">
                        {new Date(selected.updated_at).toLocaleDateString('fr-FR')}
                      </p>
                    </div>
                    {selected.service && (
                      <>
                        <div className="bg-slate-50 rounded-xl p-3">
                          <p className="text-xs text-slate-400 mb-1">Délai estimé</p>
                          <p className="text-sm font-medium text-slate-700">{selected.service.processing_days} jours</p>
                        </div>
                        <div className="bg-slate-50 rounded-xl p-3">
                          <p className="text-xs text-slate-400 mb-1">Frais</p>
                          <p className="text-sm font-medium text-slate-700">
                            {selected.service.fee === 0 ? 'Gratuit' : `${selected.service.fee.toLocaleString()} Ar`}
                          </p>
                        </div>
                      </>
                    )}
                  </div>

                  {selected.admin_notes && selected.status !== 'rejected' && (
                    <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
                      <p className="text-xs font-semibold text-blue-700 mb-1">Note de l'administration</p>
                      <p className="text-xs text-blue-600">{selected.admin_notes}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-slate-100 rounded-2xl py-20 text-center">
              <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Search size={24} className="text-slate-300" />
              </div>
              <p className="text-slate-500 font-medium text-sm">Sélectionnez une demande</p>
              <p className="text-slate-400 text-xs mt-1">Cliquez sur une demande pour voir son avancement.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
