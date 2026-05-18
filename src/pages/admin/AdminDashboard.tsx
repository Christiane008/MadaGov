/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useMemo } from 'react';
import {
  FileText, Clock, CheckCircle, XCircle, TrendingUp, Users,
  AlertCircle, BarChart3, ArrowRight, RefreshCw
} from 'lucide-react';
import { AdminApplication, AdminRole, AdminPage, CATEGORY_META, STATUS_META } from '../../types';
import { Badge } from '../../components/ui/Badge';
import { useApplicationStats } from '../../hooks/useApplicationStats';

interface AdminDashboardProps {
  applications: AdminApplication[];
  adminRole: AdminRole;
  onNavigate: (page: AdminPage, data?: unknown) => void;
  loading: boolean;
  onReload: () => void;
}

function StatCard({
  label, value, sub, icon: Icon, color, trend
}: {
  label: string; value: string | number; sub?: string;
  icon: typeof FileText; color: string; trend?: string;
}) {
  return (
    <div className="bg-white border border-slate-100 rounded-2xl p-5">
      <div className="flex items-start justify-between mb-4">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ backgroundColor: `${color}15` }}
        >
          <Icon size={18} style={{ color }} />
        </div>
        {trend && (
          <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full flex items-center gap-1">
            <TrendingUp size={10} />
            {trend}
          </span>
        )}
      </div>
      <p className="text-2xl font-black text-slate-800">{value}</p>
      <p className="text-sm text-slate-500 mt-0.5">{label}</p>
      {sub && <p className="text-xs text-slate-400 mt-1">{sub}</p>}
    </div>
  );
}

export function AdminDashboard({ applications, adminRole, onNavigate, loading, onReload }: AdminDashboardProps) {
  const stats = useApplicationStats(applications);

  const recent = applications.slice(0, 6);

  const categoryEntries = Object.entries(stats.byCategory)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);

  const maxCategoryCount = Math.max(...categoryEntries.map(([, v]) => v), 1);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-black text-slate-800">Tableau de bord</h1>
          <p className="text-slate-500 text-sm mt-0.5">
            Bienvenue, <strong>{adminRole.full_name || 'Administrateur'}</strong> —{' '}
            {new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
        </div>
        <button
          onClick={onReload}
          className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700 border border-slate-200 px-3 py-2 rounded-xl hover:bg-slate-50 transition-colors"
        >
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
          Actualiser
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <StatCard label="Total demandes" value={stats.total} icon={FileText} color="#1E3A5F" trend="+12%" />
        <StatCard label="En attente" value={stats.pending} sub="À traiter" icon={Clock} color="#B45309" />
        <StatCard label="Complétées" value={stats.completed} sub="Ce mois" icon={CheckCircle} color="#047857" trend="+8%" />
        <StatCard label="Aujourd'hui" value={stats.todaySubmitted} sub="Nouvelles demandes" icon={TrendingUp} color="#1D4ED8" />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-8">
        {(Object.entries(STATUS_META) as [string, typeof STATUS_META[keyof typeof STATUS_META]][]).map(([status, meta]) => {
          const count = stats.byStatus[status as keyof typeof stats.byStatus] || 0;
          return (
            <button
              key={status}
              onClick={() => onNavigate('admin-applications')}
              className="bg-white border border-slate-100 rounded-xl p-4 text-left hover:shadow-md transition-all group"
            >
              <p className="text-xl font-black text-slate-800">{count}</p>
              <p className="text-xs text-slate-500 mt-0.5">{meta.label}</p>
              <div className="mt-2 h-1 rounded-full" style={{ backgroundColor: meta.bg }}>
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    backgroundColor: meta.color,
                    width: `${stats.total > 0 ? (count / stats.total) * 100 : 0}%`
                  }}
                />
              </div>
            </button>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2 bg-white border border-slate-100 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-slate-800">Demandes récentes</h2>
            <button
              onClick={() => onNavigate('admin-applications')}
              className="text-xs font-semibold text-[#007F3B] hover:text-[#005A2B] flex items-center gap-1 transition-colors"
            >
              Voir tout <ArrowRight size={12} />
            </button>
          </div>
          {recent.length === 0 ? (
            <div className="py-12 text-center">
              <FileText size={32} className="text-slate-200 mx-auto mb-3" />
              <p className="text-slate-400 text-sm">Aucune demande pour l'instant</p>
            </div>
          ) : (
            <div className="space-y-3">
              {recent.map(app => {
                const statusMeta = STATUS_META[app.status] || STATUS_META.pending;
                return (
                  <button
                    key={app.id}
                    onClick={() => onNavigate('admin-application-detail', app)}
                    className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors text-left group"
                  >
                    <div className="w-9 h-9 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <FileText size={14} className="text-slate-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-slate-800 truncate group-hover:text-[#007F3B] transition-colors">
                        {app.service?.title_fr || app.service?.title || 'Service'}
                      </p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <p className="text-xs text-slate-400 font-mono">{app.reference_number}</p>
                        <span className="text-slate-300">·</span>
                        <p className="text-xs text-slate-400">
                          {app.profile?.full_name || 'Citoyen'}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <Badge label={statusMeta.label} color={statusMeta.color} bg={statusMeta.bg} size="sm" />
                      <p className="text-xs text-slate-400 hidden sm:block">
                        {new Date(app.submitted_at).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' })}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div className="bg-white border border-slate-100 rounded-2xl p-6">
            <h2 className="font-bold text-slate-800 mb-5 flex items-center gap-2">
              <BarChart3 size={16} className="text-[#007F3B]" />
              Par catégorie
            </h2>
            {categoryEntries.length === 0 ? (
              <p className="text-slate-400 text-sm text-center py-6">Aucune donnée</p>
            ) : (
              <div className="space-y-3">
                {categoryEntries.map(([cat, count]) => {
                  const meta = CATEGORY_META[cat] || { label: cat, color: '#64748B', bg: '#F8FAFC' };
                  const pct = Math.round((count / maxCategoryCount) * 100);
                  return (
                    <div key={cat}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-medium text-slate-600">{meta.label}</span>
                        <span className="text-xs font-bold text-slate-800">{count}</span>
                      </div>
                      <div className="h-1.5 bg-slate-100 rounded-full">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{ width: `${pct}%`, backgroundColor: meta.color }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="bg-[#0F2942] rounded-2xl p-5">
            <h3 className="text-white font-bold text-sm mb-4 flex items-center gap-2">
              <AlertCircle size={14} className="text-amber-400" />
              Actions requises
            </h3>
            <div className="space-y-3">
              <div className="bg-white/5 rounded-xl p-3 flex items-center justify-between">
                <div>
                  <p className="text-white text-xs font-semibold">En attente</p>
                  <p className="text-slate-400 text-xs">Dossiers à examiner</p>
                </div>
                <span className="text-2xl font-black text-amber-400">{stats.pending}</span>
              </div>
              <div className="bg-white/5 rounded-xl p-3 flex items-center justify-between">
                <div>
                  <p className="text-white text-xs font-semibold">En révision</p>
                  <p className="text-slate-400 text-xs">En cours de traitement</p>
                </div>
                <span className="text-2xl font-black text-blue-400">{stats.underReview}</span>
              </div>
              <button
                onClick={() => onNavigate('admin-applications')}
                className="w-full py-2 bg-[#007F3B] text-white text-xs font-semibold rounded-lg hover:bg-[#005A2B] transition-colors flex items-center justify-center gap-2 mt-1"
              >
                Traiter les demandes <ArrowRight size={12} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-[#007F3B]/10 to-[#1E3A5F]/10 border border-[#007F3B]/20 rounded-2xl p-5 flex items-center gap-4">
        <div className="w-10 h-10 bg-[#007F3B] rounded-xl flex items-center justify-center flex-shrink-0">
          <Users size={18} className="text-white" />
        </div>
        <div className="flex-1">
          <p className="text-slate-800 font-bold text-sm">Portail e-Gouvernement Madagascar 2035</p>
          <p className="text-slate-500 text-xs mt-0.5">
            Plateforme de digitalisation des services publics — Ministère du Numérique
          </p>
        </div>
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-xs text-green-600 font-semibold">Système opérationnel</span>
        </div>
      </div>
    </div>
  );
}
