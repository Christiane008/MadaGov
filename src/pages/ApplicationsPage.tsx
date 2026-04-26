import React, { useState } from 'react';
import { FileText, Clock, Search, Plus, ChevronRight, Calendar, Hash } from 'lucide-react';
import { Application, STATUS_META, Page } from '../types';
import { Badge } from '../components/ui/Badge';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';

interface ApplicationsPageProps {
  applications: Application[];
  loading: boolean;
  onNavigate: (page: Page, data?: unknown) => void;
}

const STATUS_FILTERS = [
  { key: 'all', label: 'Toutes' },
  { key: 'pending', label: 'En attente' },
  { key: 'under_review', label: 'En révision' },
  { key: 'approved', label: 'Approuvées' },
  { key: 'completed', label: 'Complétées' },
  { key: 'rejected', label: 'Rejetées' },
];

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('fr-FR', {
    day: '2-digit', month: 'short', year: 'numeric'
  });
}

export function ApplicationsPage({ applications, loading, onNavigate }: ApplicationsPageProps) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = applications.filter(app => {
    const matchStatus = statusFilter === 'all' || app.status === statusFilter;
    const q = search.toLowerCase();
    const matchSearch = !q
      || app.reference_number.toLowerCase().includes(q)
      || (app.service?.title_fr || app.service?.title || '').toLowerCase().includes(q);
    return matchStatus && matchSearch;
  });

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-black text-slate-800 mb-1">Mes demandes</h1>
          <p className="text-slate-500">Gérez et suivez toutes vos démarches administratives.</p>
        </div>
        <button
          onClick={() => onNavigate('services')}
          className="flex items-center gap-2 bg-[#007F3B] text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-[#005A2B] transition-colors shadow-lg shadow-[#007F3B]/20"
        >
          <Plus size={15} />
          Nouvelle demande
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-4 mb-6">
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Rechercher par numéro de référence ou service..."
            className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#007F3B]/20 focus:border-[#007F3B] transition-all"
          />
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-3 mb-6">
        {STATUS_FILTERS.map(({ key, label }) => {
          const count = key === 'all' ? applications.length : applications.filter(a => a.status === key).length;
          return (
            <button
              key={key}
              onClick={() => setStatusFilter(key)}
              className={`flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-150 ${
                statusFilter === key
                  ? 'bg-[#007F3B] text-white shadow-md shadow-[#007F3B]/20'
                  : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300'
              }`}
            >
              {label}
              <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                statusFilter === key ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
              }`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white border border-slate-100 rounded-2xl py-20 text-center">
          <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <FileText size={24} className="text-slate-300" />
          </div>
          {applications.length === 0 ? (
            <>
              <p className="text-slate-500 font-semibold text-sm">Aucune demande pour l'instant</p>
              <p className="text-slate-400 text-xs mt-1">Commencez une nouvelle démarche administrative.</p>
              <button
                onClick={() => onNavigate('services')}
                className="mt-4 inline-flex items-center gap-2 bg-[#007F3B] text-white text-sm font-semibold px-6 py-2.5 rounded-xl hover:bg-[#005A2B] transition-colors"
              >
                <Plus size={14} />
                Commencer
              </button>
            </>
          ) : (
            <>
              <p className="text-slate-500 font-semibold text-sm">Aucune demande trouvée</p>
              <p className="text-slate-400 text-xs mt-1">Essayez d'autres critères de recherche.</p>
            </>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map(app => {
            const meta = STATUS_META[app.status] || STATUS_META.pending;
            return (
              <div
                key={app.id}
                className="bg-white border border-slate-100 hover:border-slate-200 hover:shadow-md rounded-2xl p-5 cursor-pointer transition-all duration-200 group"
                onClick={() => onNavigate('tracking')}
              >
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 bg-slate-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <FileText size={18} className="text-slate-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h3 className="font-bold text-slate-800 text-sm group-hover:text-[#007F3B] transition-colors truncate">
                        {app.service?.title_fr || app.service?.title || 'Service'}
                      </h3>
                      <Badge label={meta.label} color={meta.color} bg={meta.bg} size="sm" />
                    </div>
                    <div className="flex flex-wrap gap-4 text-xs text-slate-400">
                      <div className="flex items-center gap-1.5">
                        <Hash size={11} />
                        <span className="font-mono">{app.reference_number}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Calendar size={11} />
                        <span>{formatDate(app.submitted_at)}</span>
                      </div>
                      {app.service && (
                        <div className="flex items-center gap-1.5">
                          <Clock size={11} />
                          <span>~{app.service.processing_days}j de traitement</span>
                        </div>
                      )}
                    </div>
                    {app.notes && (
                      <p className="text-xs text-slate-500 mt-2 bg-slate-50 rounded-lg px-3 py-2">{app.notes}</p>
                    )}
                  </div>
                  <ChevronRight size={16} className="text-slate-300 group-hover:text-[#007F3B] group-hover:translate-x-1 transition-all flex-shrink-0 mt-1" />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
