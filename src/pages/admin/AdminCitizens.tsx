/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState, useMemo } from 'react';
import {
  Search, Users, CheckCircle, XCircle, Shield, ShieldOff,
  Calendar, Phone, MapPin, Hash, AlertCircle
} from 'lucide-react';
import { Profile } from '../../types';
import { LoadingSpinner } from '../../components/ui/LoadingSpinner';

interface AdminCitizensProps {
  citizens: Profile[];
  loading: boolean;
  onToggleVerified: (id: string, value: boolean) => void;
}

export function AdminCitizens({ citizens, loading, onToggleVerified }: AdminCitizensProps) {
  const [search, setSearch] = useState('');
  const [verifiedFilter, setVerifiedFilter] = useState<'all' | 'verified' | 'unverified'>('all');
  const [toggling, setToggling] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return citizens.filter(c => {
      const matchVerified = verifiedFilter === 'all'
        || (verifiedFilter === 'verified' && c.is_verified)
        || (verifiedFilter === 'unverified' && !c.is_verified);
      const q = search.toLowerCase();
      const matchSearch = !q
        || (c.full_name || '').toLowerCase().includes(q)
        || (c.national_id || '').toLowerCase().includes(q)
        || (c.phone || '').toLowerCase().includes(q)
        || (c.region || '').toLowerCase().includes(q);
      return matchVerified && matchSearch;
    });
  }, [citizens, search, verifiedFilter]);

  async function handleToggle(id: string, value: boolean) {
    setToggling(id);
    await onToggleVerified(id, value);
    setToggling(null);
  }

  const verified = citizens.filter(c => c.is_verified).length;
  const unverified = citizens.length - verified;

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
        <h1 className="text-2xl font-black text-slate-800">Gestion des citoyens</h1>
        <p className="text-slate-500 text-sm mt-0.5">
          {citizens.length} citoyen{citizens.length !== 1 ? 's' : ''} enregistré{citizens.length !== 1 ? 's' : ''}
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Total inscrits', value: citizens.length, icon: Users, color: '#1E3A5F' },
          { label: 'Profils vérifiés', value: verified, icon: Shield, color: '#047857' },
          { label: 'Non vérifiés', value: unverified, icon: AlertCircle, color: '#B45309' },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-white border border-slate-100 rounded-2xl p-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${color}15` }}>
                <Icon size={16} style={{ color }} />
              </div>
              <div>
                <p className="text-xl font-black text-slate-800">{value}</p>
                <p className="text-xs text-slate-500">{label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-4 mb-5 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Rechercher par nom, CIN, téléphone, région..."
            className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#007F3B]/20 focus:border-[#007F3B] transition-all"
          />
        </div>
        <div className="flex gap-2">
          {([['all', 'Tous'], ['verified', 'Vérifiés'], ['unverified', 'Non vérifiés']] as const).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setVerifiedFilter(key)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                verifiedFilter === key
                  ? 'bg-[#0F2942] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white border border-slate-100 rounded-2xl py-20 text-center">
          <Users size={32} className="text-slate-200 mx-auto mb-3" />
          <p className="text-slate-400 text-sm">Aucun citoyen trouvé</p>
        </div>
      ) : (
        <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden">
          <div className="hidden md:grid grid-cols-12 gap-4 px-5 py-3 border-b border-slate-50 bg-slate-50/60">
            <div className="col-span-3 text-xs font-semibold text-slate-400 uppercase tracking-wide">Nom</div>
            <div className="col-span-2 text-xs font-semibold text-slate-400 uppercase tracking-wide">CIN</div>
            <div className="col-span-2 text-xs font-semibold text-slate-400 uppercase tracking-wide">Téléphone</div>
            <div className="col-span-2 text-xs font-semibold text-slate-400 uppercase tracking-wide">Région</div>
            <div className="col-span-2 text-xs font-semibold text-slate-400 uppercase tracking-wide">Inscrit le</div>
            <div className="col-span-1 text-xs font-semibold text-slate-400 uppercase tracking-wide">Vérifié</div>
          </div>
          <div className="divide-y divide-slate-50">
            {filtered.map(citizen => (
              <div key={citizen.id} className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 px-5 py-4 items-center hover:bg-slate-50/50 transition-colors">
                <div className="col-span-1 md:col-span-3 flex items-center gap-3">
                  <div className="w-9 h-9 bg-gradient-to-br from-[#007F3B] to-[#1E3A5F] rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                    {(citizen.full_name || 'C')[0].toUpperCase()}
                  </div>
                  <p className="text-sm font-semibold text-slate-800 truncate">{citizen.full_name || 'N/A'}</p>
                </div>
                <div className="col-span-1 md:col-span-2">
                  <p className="text-xs font-mono text-slate-500">{citizen.national_id || '—'}</p>
                </div>
                <div className="col-span-1 md:col-span-2">
                  <p className="text-xs text-slate-500">{citizen.phone || '—'}</p>
                </div>
                <div className="col-span-1 md:col-span-2">
                  <p className="text-xs text-slate-500">{citizen.region || '—'}</p>
                </div>
                <div className="col-span-1 md:col-span-2">
                  <p className="text-xs text-slate-400">
                    {new Date(citizen.created_at).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })}
                  </p>
                </div>
                <div className="col-span-1 flex items-center gap-2">
                  {citizen.is_verified ? (
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
                      <Shield size={13} />
                      Vérifié
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
                      <ShieldOff size={13} />
                      Non vérifié
                    </span>
                  )}
                  <button
                    onClick={() => handleToggle(citizen.id, !citizen.is_verified)}
                    disabled={toggling === citizen.id}
                    className={`ml-auto w-8 h-4 rounded-full transition-all flex-shrink-0 relative ${
                      citizen.is_verified ? 'bg-[#007F3B]' : 'bg-slate-200'
                    } disabled:opacity-50`}
                  >
                    <span className={`absolute top-0.5 w-3 h-3 bg-white rounded-full shadow-sm transition-all ${
                      citizen.is_verified ? 'left-4' : 'left-0.5'
                    }`} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
