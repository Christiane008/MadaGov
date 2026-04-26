import React from 'react';
import {
  FileText, Clock, CheckCircle, AlertCircle, Plus, ChevronRight,
  TrendingUp, Shield, Bell, ArrowUpRight
} from 'lucide-react';
import { Application, Profile, Service, STATUS_META, CATEGORY_META } from '../types';
import { Badge } from '../components/ui/Badge';
import { Page } from '../types';

interface DashboardPageProps {
  profile: Profile | null;
  applications: Application[];
  services: Service[];
  unreadCount: number;
  onNavigate: (page: Page, data?: unknown) => void;
  userEmail: string;
}

export function DashboardPage({ profile, applications, services, unreadCount, onNavigate, userEmail }: DashboardPageProps) {
  const displayName = profile?.full_name || userEmail.split('@')[0];
  const pending = applications.filter(a => a.status === 'pending').length;
  const underReview = applications.filter(a => a.status === 'under_review').length;
  const completed = applications.filter(a => a.status === 'completed' || a.status === 'approved').length;
  const recent = applications.slice(0, 5);

  const getHour = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Bonjour';
    if (h < 18) return 'Bon après-midi';
    return 'Bonsoir';
  };

  const QUICK_SERVICES = services.slice(0, 6);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-black text-slate-800">
          {getHour()}, <span className="text-[#007F3B]">{displayName}</span> 👋
        </h1>
        <p className="text-slate-500 mt-1">Voici un aperçu de vos démarches administratives.</p>
      </div>

      {!profile?.national_id && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-6 flex items-center gap-4">
          <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
            <AlertCircle size={20} className="text-amber-600" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-amber-800">Complétez votre profil</p>
            <p className="text-xs text-amber-600 mt-0.5">Ajoutez votre numéro CIN pour accélérer vos demandes.</p>
          </div>
          <button
            onClick={() => onNavigate('profile')}
            className="flex items-center gap-1 text-xs font-semibold text-amber-700 hover:text-amber-900 transition-colors"
          >
            Compléter <ChevronRight size={14} />
          </button>
        </div>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total des demandes', value: applications.length, icon: FileText, color: '#1E3A5F', bg: '#EFF6FF' },
          { label: 'En attente', value: pending, icon: Clock, color: '#B45309', bg: '#FFFBEB' },
          { label: 'En révision', value: underReview, icon: AlertCircle, color: '#1D4ED8', bg: '#EFF6FF' },
          { label: 'Terminées', value: completed, icon: CheckCircle, color: '#047857', bg: '#ECFDF5' },
        ].map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} className="bg-white rounded-2xl border border-slate-100 p-5 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: bg }}>
                <Icon size={18} style={{ color }} />
              </div>
              <ArrowUpRight size={14} className="text-slate-300" />
            </div>
            <p className="text-3xl font-black text-slate-800">{value}</p>
            <p className="text-slate-500 text-xs mt-1">{label}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 overflow-hidden">
          <div className="flex items-center justify-between p-6 border-b border-slate-50">
            <h2 className="font-bold text-slate-800">Demandes récentes</h2>
            <button
              onClick={() => onNavigate('applications')}
              className="text-xs font-semibold text-[#007F3B] hover:text-[#005A2B] flex items-center gap-1 transition-colors"
            >
              Voir tout <ChevronRight size={13} />
            </button>
          </div>
          {recent.length === 0 ? (
            <div className="py-16 text-center">
              <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FileText size={24} className="text-slate-300" />
              </div>
              <p className="text-slate-500 font-medium text-sm">Aucune demande pour l'instant</p>
              <p className="text-slate-400 text-xs mt-1">Commencez par choisir un service ci-dessous.</p>
              <button
                onClick={() => onNavigate('services')}
                className="mt-4 inline-flex items-center gap-2 bg-[#007F3B] text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-[#005A2B] transition-colors"
              >
                <Plus size={14} />
                Nouvelle demande
              </button>
            </div>
          ) : (
            <div className="divide-y divide-slate-50">
              {recent.map(app => {
                const meta = STATUS_META[app.status];
                return (
                  <div
                    key={app.id}
                    className="flex items-center gap-4 px-6 py-4 hover:bg-slate-50 cursor-pointer transition-colors"
                    onClick={() => onNavigate('tracking')}
                  >
                    <div className="w-9 h-9 bg-slate-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <FileText size={16} className="text-slate-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-slate-800 truncate">
                        {app.service?.title_fr || app.service?.title || 'Service'}
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5 font-mono">{app.reference_number}</p>
                    </div>
                    <Badge label={meta.label} color={meta.color} bg={meta.bg} size="sm" />
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="space-y-4">
          {unreadCount > 0 && (
            <div
              className="bg-gradient-to-br from-[#007F3B] to-[#005A2B] rounded-2xl p-5 cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => onNavigate('notifications')}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center">
                  <Bell size={18} className="text-white" />
                </div>
                <div className="w-6 h-6 bg-[#FC3D32] rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">{unreadCount}</span>
                </div>
              </div>
              <p className="text-white font-bold text-sm">{unreadCount} nouvelle{unreadCount > 1 ? 's' : ''} notification{unreadCount > 1 ? 's' : ''}</p>
              <p className="text-green-200 text-xs mt-1">Cliquez pour voir les mises à jour</p>
            </div>
          )}

          <div className="bg-gradient-to-br from-[#0F2942] to-[#1E3A5F] rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 bg-white/10 rounded-xl flex items-center justify-center">
                <TrendingUp size={18} className="text-[#4ADE80]" />
              </div>
              <p className="text-white font-bold text-sm">Statistiques 2035</p>
            </div>
            <div className="space-y-3">
              {[
                { label: 'Délai moyen de traitement', value: '72h', positive: true },
                { label: 'Taux de réussite', value: '94%', positive: true },
                { label: 'Services disponibles', value: '38', positive: true },
              ].map(({ label, value, positive }) => (
                <div key={label} className="flex items-center justify-between">
                  <span className="text-slate-400 text-xs">{label}</span>
                  <span className={`text-sm font-bold ${positive ? 'text-[#4ADE80]' : 'text-red-400'}`}>{value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-100 rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 bg-[#EFF6FF] rounded-xl flex items-center justify-center">
                <Shield size={18} className="text-[#1D4ED8]" />
              </div>
              <p className="font-bold text-slate-800 text-sm">Profil sécurisé</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500">Email vérifié</span>
                <CheckCircle size={13} className="text-[#047857]" />
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500">CIN renseignée</span>
                {profile?.national_id
                  ? <CheckCircle size={13} className="text-[#047857]" />
                  : <AlertCircle size={13} className="text-amber-500" />
                }
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500">Connexion SSL</span>
                <CheckCircle size={13} className="text-[#047857]" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-bold text-slate-800">Services rapides</h2>
          <button
            onClick={() => onNavigate('services')}
            className="text-xs font-semibold text-[#007F3B] hover:text-[#005A2B] flex items-center gap-1 transition-colors"
          >
            Voir tout <ChevronRight size={13} />
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {QUICK_SERVICES.map(service => {
            const catMeta = CATEGORY_META[service.category] || { color: '#1E3A5F', bg: '#EFF6FF' };
            return (
              <button
                key={service.id}
                onClick={() => onNavigate('service-detail', service)}
                className="group flex flex-col items-center gap-2 p-4 rounded-xl border border-slate-100 hover:border-slate-200 hover:shadow-md transition-all duration-200 text-center"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform"
                  style={{ backgroundColor: catMeta.bg }}
                >
                  <FileText size={18} style={{ color: catMeta.color }} />
                </div>
                <p className="text-xs font-medium text-slate-700 leading-tight line-clamp-2">
                  {service.title_fr || service.title}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
