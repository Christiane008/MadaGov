/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState, useMemo } from 'react';
import {
  Search, Filter, FileText, Calendar, Hash, ChevronRight,
  Clock, AlertCircle, CheckCircle, XCircle, Eye
} from 'lucide-react';
import { AdminApplication, AdminPage, STATUS_META, CATEGORY_META } from '../../types';
import { Badge } from '../../components/ui/Badge';
import { LoadingSpinner } from '../../components/ui/LoadingSpinner';

interface AdminApplicationsProps {
  applications: AdminApplication[];
  loading: boolean;
  onNavigate: (page: AdminPage, data?: unknown) => void;
}

const STATUS_FILTERS = [
  { key: 'all', label: 'Toutes' },
  { key: 'pending', label: 'En attente' },
  { key: 'under_review', label: 'En révision' },
  { key: 'approved', label: 'Approuvées' },
  { key: 'completed', label: 'Complétées' },
  { key: 'rejected', label: 'Rejetées' },
];

const PRIORITY_ICONS: Record<string, { icon: typeof Clock; color: string }> = {
  pending: { icon: AlertCircle, color: '#B45309' },
  under_review: { icon: Clock, color: '#1D4ED8' },
  approved: { icon: CheckCircle, color: '#047857' },
  completed: { icon: CheckCircle, color: '#064E3B' },
  rejected: { icon: XCircle, color: '#DC2626' },
};

export function AdminApplications({ applications, loading, onNavigate }: AdminApplicationsProps) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'status'>('newest');

  const categories = useMemo(() => {
    const cats = [...new Set(applications.map(a => a.service?.category).filter(Boolean))];
    return cats;
  }, [applications]);

  const filtered = useMemo(() => {
    let result = applications.filter(app => {
      const matchStatus = statusFilter === 'all' || app.status === statusFilter;
      const matchCat = categoryFilter === 'all' || app.service?.category === categoryFilter;
      const q = search.toLowerCase();
      const matchSearch = !q
        || app.reference_number.toLowerCase().includes(q)
        || (app.service?.title_fr || '').toLowerCase().includes(q)
        || (app.profile?.full_name || '').toLowerCase().includes(q)
        || (app.profile?.national_id || '').toLowerCase().includes(q);
      return matchStatus && matchCat && matchSearch;
    });

    if (sortBy === 'oldest') result = [...result].reverse();
    else if (sortBy === 'status') {
      const order = ['pending', 'under_review', 'approved', 'completed', 'rejected'];
      result = [...result].sort((a, b) => order.indexOf(a.status) - order.indexOf(b.status));
    }

    return result;
  }, [applications, search, statusFilter, categoryFilter, sortBy]);

  if (loading) {
    return (
      <div className="p-8 flex justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-black text-slate-800">Gestion des demandes</h1>
        <p className="text-slate-500 text-sm mt-0.5">
          {filtered.length} demande{filtered.length !== 1 ? 's' : ''} affichée{filtered.length !== 1 ? 's' : ''}
          {statusFilter !== 'all' ? ` · Filtre: ${STATUS_FILTERS.find(f => f.key === statusFilter)?.label}` : ''}
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-4 mb-5 space-y-3">
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Rechercher par référence, citoyen, CIN ou service..."
            className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#007F3B]/20 focus:border-[#007F3B] transition-all"
          />
        </div>
        <div className="flex flex-wrap gap-2 items-center">
          <Filter size={13} className="text-slate-400" />
          <select
            value={categoryFilter}
            onChange={e => setCategoryFilter(e.target.value)}
            className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#007F3B]/20 focus:border-[#007F3B] transition-all text-slate-700"
          >
            <option value="all">Toutes catégories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{CATEGORY_META[cat!]?.label || cat}</option>
            ))}
          </select>
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value as typeof sortBy)}
            className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#007F3B]/20 focus:border-[#007F3B] transition-all text-slate-700"
          >
            <option value="newest">Plus récentes</option>
            <option value="oldest">Plus anciennes</option>
            <option value="status">Par statut</option>
          </select>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-3 mb-5 scrollbar-hide">
        {STATUS_FILTERS.map(({ key, label }) => {
          const count = key === 'all' ? applications.length : applications.filter(a => a.status === key).length;
          return (
            <button
              key={key}
              onClick={() => setStatusFilter(key)}
              className={`flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-150 ${
                statusFilter === key
                  ? 'bg-[#0F2942] text-white shadow-md'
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
          <FileText size={32} className="text-slate-200 mx-auto mb-3" />
          <p className="text-slate-400 text-sm font-medium">Aucune demande trouvée</p>
        </div>
      ) : (
        <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden">
          <div className="hidden md:grid grid-cols-12 gap-4 px-5 py-3 border-b border-slate-50 bg-slate-50/60">
            <div className="col-span-1 text-xs font-semibold text-slate-400 uppercase tracking-wide">#</div>
            <div className="col-span-3 text-xs font-semibold text-slate-400 uppercase tracking-wide">Référence & Service</div>
            <div className="col-span-3 text-xs font-semibold text-slate-400 uppercase tracking-wide">Citoyen</div>
            <div className="col-span-2 text-xs font-semibold text-slate-400 uppercase tracking-wide">Catégorie</div>
            <div className="col-span-2 text-xs font-semibold text-slate-400 uppercase tracking-wide">Statut</div>
            <div className="col-span-1 text-xs font-semibold text-slate-400 uppercase tracking-wide">Date</div>
          </div>
          <div className="divide-y divide-slate-50">
            {filtered.map((app, index) => {
              const statusMeta = STATUS_META[app.status] || STATUS_META.pending;
              const catMeta = CATEGORY_META[app.service?.category || ''] || { label: app.service?.category || '—', color: '#64748B', bg: '#F8FAFC' };
              const PriorityIcon = PRIORITY_ICONS[app.status]?.icon || Clock;

              return (
                <button
                  key={app.id}
                  onClick={() => onNavigate('admin-application-detail', app)}
                  className="w-full grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 px-5 py-4 hover:bg-slate-50/80 transition-colors text-left group items-center"
                >
                  <div className="hidden md:flex col-span-1 items-center">
                    <PriorityIcon size={15} style={{ color: PRIORITY_ICONS[app.status]?.color || '#64748B' }} />
                  </div>
                  <div className="col-span-1 md:col-span-3">
                    <p className="text-sm font-bold text-slate-800 group-hover:text-[#007F3B] transition-colors truncate">
                      {app.service?.title_fr || app.service?.title || 'Service inconnu'}
                    </p>
                    <p className="text-xs font-mono text-slate-400 mt-0.5">{app.reference_number}</p>
                  </div>
                  <div className="col-span-1 md:col-span-3">
                    <p className="text-sm text-slate-700 font-medium truncate">{app.profile?.full_name || 'N/A'}</p>
                    <p className="text-xs text-slate-400 font-mono">{app.profile?.national_id || '—'}</p>
                  </div>
                  <div className="col-span-1 md:col-span-2">
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ color: catMeta.color, backgroundColor: catMeta.bg }}>
                      {catMeta.label}
                    </span>
                  </div>
                  <div className="col-span-1 md:col-span-2">
                    <Badge label={statusMeta.label} color={statusMeta.color} bg={statusMeta.bg} size="sm" />
                  </div>
                  <div className="col-span-1 flex items-center justify-between md:justify-start gap-2">
                    <span className="text-xs text-slate-400">
                      {new Date(app.submitted_at).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' })}
                    </span>
                    <Eye size={14} className="text-slate-300 group-hover:text-[#007F3B] transition-colors ml-auto" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
