/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useMemo } from 'react';
import {
  BarChart3, TrendingUp, FileText, Users, Clock, CheckCircle,
  Download, Calendar, Award
} from 'lucide-react';
import { AdminApplication, CATEGORY_META, STATUS_META } from '../../types';

interface AdminReportsProps {
  applications: AdminApplication[];
}

export function AdminReports({ applications }: AdminReportsProps) {
  const stats = useMemo(() => {
    const total = applications.length;
    const completed = applications.filter(a => a.status === 'completed').length;
    const rejected = applications.filter(a => a.status === 'rejected').length;
    const pending = applications.filter(a => a.status === 'pending').length;

    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;
    const rejectionRate = total > 0 ? Math.round((rejected / total) * 100) : 0;

    const byCategory = applications.reduce((acc, app) => {
      const cat = app.service?.category || 'unknown';
      if (!acc[cat]) acc[cat] = { total: 0, completed: 0, pending: 0, rejected: 0 };
      acc[cat].total++;
      if (app.status === 'completed') acc[cat].completed++;
      if (app.status === 'pending') acc[cat].pending++;
      if (app.status === 'rejected') acc[cat].rejected++;
      return acc;
    }, {} as Record<string, { total: number; completed: number; pending: number; rejected: number }>);

    const byMonth = applications.reduce((acc, app) => {
      const month = new Date(app.submitted_at).toLocaleDateString('fr-FR', { month: 'short', year: '2-digit' });
      acc[month] = (acc[month] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const topServices = Object.entries(
      applications.reduce((acc, app) => {
        const key = app.service?.title_fr || app.service?.title || 'Inconnu';
        acc[key] = (acc[key] || 0) + 1;
        return acc;
      }, {} as Record<string, number>)
    ).sort((a, b) => b[1] - a[1]).slice(0, 5);

    const uniqueCitizens = new Set(applications.map(a => a.user_id)).size;

    const avgProcessingDays = applications
      .filter(a => a.service?.processing_days)
      .reduce((sum, a) => sum + (a.service?.processing_days || 0), 0) /
      Math.max(applications.filter(a => a.service?.processing_days).length, 1);

    return {
      total, completed, rejected, pending, completionRate, rejectionRate,
      byCategory, byMonth, topServices, uniqueCitizens, avgProcessingDays: Math.round(avgProcessingDays)
    };
  }, [applications]);

  const maxMonthCount = Math.max(...Object.values(stats.byMonth), 1);
  const categoryEntries = Object.entries(stats.byCategory).sort((a, b) => b[1].total - a[1].total);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-black text-slate-800">Rapports & Statistiques</h1>
          <p className="text-slate-500 text-sm mt-0.5">Vue d'ensemble des performances du portail</p>
        </div>
        <button className="flex items-center gap-2 text-sm font-semibold border border-slate-200 px-4 py-2 rounded-xl hover:bg-slate-50 transition-colors text-slate-600">
          <Download size={14} />
          Exporter PDF
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total demandes', value: stats.total, icon: FileText, color: '#1E3A5F' },
          { label: 'Citoyens actifs', value: stats.uniqueCitizens, icon: Users, color: '#047857' },
          { label: 'Taux de complétion', value: `${stats.completionRate}%`, icon: CheckCircle, color: '#047857' },
          { label: 'Délai moyen', value: `${stats.avgProcessingDays}j`, icon: Clock, color: '#B45309' },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-white border border-slate-100 rounded-2xl p-5">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-3" style={{ backgroundColor: `${color}15` }}>
              <Icon size={16} style={{ color }} />
            </div>
            <p className="text-2xl font-black text-slate-800">{value}</p>
            <p className="text-xs text-slate-500 mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white border border-slate-100 rounded-2xl p-6">
          <h2 className="font-bold text-slate-800 mb-5 flex items-center gap-2">
            <BarChart3 size={16} className="text-[#007F3B]" />
            Demandes par catégorie
          </h2>
          {categoryEntries.length === 0 ? (
            <p className="text-slate-400 text-sm text-center py-8">Aucune donnée</p>
          ) : (
            <div className="space-y-4">
              {categoryEntries.map(([cat, data]) => {
                const meta = CATEGORY_META[cat] || { label: cat, color: '#64748B', bg: '#F8FAFC' };
                const maxTotal = Math.max(...categoryEntries.map(([, d]) => d.total), 1);
                return (
                  <div key={cat}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm font-semibold text-slate-700">{meta.label}</span>
                      <div className="flex items-center gap-3 text-xs text-slate-500">
                        <span className="text-emerald-600 font-semibold">{data.completed} complétées</span>
                        <span className="font-bold text-slate-800">{data.total} total</span>
                      </div>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${(data.total / maxTotal) * 100}%`,
                          backgroundColor: meta.color
                        }}
                      />
                    </div>
                    <div className="flex gap-3 mt-1">
                      <div className="h-1 rounded-full bg-emerald-400" style={{ width: `${data.total > 0 ? (data.completed / data.total) * 100 : 0}%`, maxWidth: '100%' }} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="bg-white border border-slate-100 rounded-2xl p-6">
          <h2 className="font-bold text-slate-800 mb-5 flex items-center gap-2">
            <Award size={16} className="text-[#007F3B]" />
            Services les plus demandés
          </h2>
          {stats.topServices.length === 0 ? (
            <p className="text-slate-400 text-sm text-center py-8">Aucune donnée</p>
          ) : (
            <div className="space-y-3">
              {stats.topServices.map(([name, count], i) => (
                <div key={name} className="flex items-center gap-4">
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black flex-shrink-0 ${
                    i === 0 ? 'bg-amber-100 text-amber-600' :
                    i === 1 ? 'bg-slate-100 text-slate-600' :
                    i === 2 ? 'bg-orange-100 text-orange-600' : 'bg-slate-50 text-slate-400'
                  }`}>
                    {i + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-700 truncate">{name}</p>
                    <div className="h-1.5 bg-slate-100 rounded-full mt-1">
                      <div
                        className="h-full bg-[#007F3B] rounded-full"
                        style={{ width: `${(count / (stats.topServices[0]?.[1] || 1)) * 100}%` }}
                      />
                    </div>
                  </div>
                  <span className="text-sm font-bold text-slate-800 flex-shrink-0">{count}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="bg-white border border-slate-100 rounded-2xl p-6 mb-6">
        <h2 className="font-bold text-slate-800 mb-5 flex items-center gap-2">
          <TrendingUp size={16} className="text-[#007F3B]" />
          Activité mensuelle
        </h2>
        {Object.keys(stats.byMonth).length === 0 ? (
          <p className="text-slate-400 text-sm text-center py-8">Aucune donnée disponible</p>
        ) : (
          <div className="flex items-end gap-2 h-32">
            {Object.entries(stats.byMonth).slice(-12).map(([month, count]) => (
              <div key={month} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-xs text-slate-500 font-semibold">{count}</span>
                <div
                  className="w-full bg-[#007F3B]/80 rounded-t-md transition-all hover:bg-[#007F3B]"
                  style={{ height: `${(count / maxMonthCount) * 80}px`, minHeight: '4px' }}
                />
                <span className="text-[10px] text-slate-400 truncate w-full text-center">{month}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {(Object.entries(STATUS_META) as [string, typeof STATUS_META[keyof typeof STATUS_META]][]).map(([status, meta]) => {
          const count = applications.filter(a => a.status === status).length;
          const pct = applications.length > 0 ? Math.round((count / applications.length) * 100) : 0;
          return (
            <div key={status} className="bg-white border border-slate-100 rounded-2xl p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ color: meta.color, backgroundColor: meta.bg }}>
                  {meta.label}
                </span>
                <span className="text-sm font-black text-slate-800">{count}</span>
              </div>
              <div className="h-1.5 bg-slate-100 rounded-full">
                <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: meta.color }} />
              </div>
              <p className="text-xs text-slate-400 mt-1">{pct}% du total</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
