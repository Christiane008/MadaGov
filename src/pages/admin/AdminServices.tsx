/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState } from 'react';
import { Search, Settings, Clock, CreditCard, ToggleLeft, ToggleRight, CreditCard as Edit2, Check, X } from 'lucide-react';
import { Service, CATEGORY_META } from '../../types';
import { LoadingSpinner } from '../../components/ui/LoadingSpinner';

interface AdminServicesProps {
  services: Service[];
  loading: boolean;
  onToggleActive: (id: string, value: boolean) => void;
  onUpdateService: (id: string, updates: { processing_days?: number; fee?: number }) => Promise<{ error: unknown }>;
}

function EditableField({
  value, type, onSave
}: {
  value: number;
  type: 'days' | 'fee';
  onSave: (v: number) => Promise<void>;
}) {
  const [editing, setEditing] = useState(false);
  const [val, setVal] = useState(String(value));
  const [loading, setLoading] = useState(false);

  async function handleSave() {
    setLoading(true);
    await onSave(Number(val));
    setLoading(false);
    setEditing(false);
  }

  if (!editing) {
    return (
      <button
        onClick={() => setEditing(true)}
        className="flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-[#007F3B] group transition-colors"
      >
        <span>{type === 'fee' ? (value === 0 ? 'Gratuit' : `${value.toLocaleString('fr-FR')} Ar`) : `${value}j`}</span>
        <Edit2 size={11} className="text-slate-300 group-hover:text-[#007F3B] transition-colors" />
      </button>
    );
  }

  return (
    <div className="flex items-center gap-1">
      <input
        type="number"
        value={val}
        onChange={e => setVal(e.target.value)}
        className="w-20 px-2 py-1 border border-[#007F3B] rounded-lg text-xs focus:outline-none"
        autoFocus
        min={0}
      />
      {type === 'fee' && <span className="text-xs text-slate-400">Ar</span>}
      {loading ? (
        <LoadingSpinner size="sm" />
      ) : (
        <>
          <button onClick={handleSave} className="w-6 h-6 bg-[#007F3B] rounded-md flex items-center justify-center text-white hover:bg-[#005A2B]">
            <Check size={11} />
          </button>
          <button onClick={() => { setEditing(false); setVal(String(value)); }} className="w-6 h-6 bg-slate-200 rounded-md flex items-center justify-center text-slate-600 hover:bg-slate-300">
            <X size={11} />
          </button>
        </>
      )}
    </div>
  );
}

export function AdminServices({ services, loading, onToggleActive, onUpdateService }: AdminServicesProps) {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [activeFilter, setActiveFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [toggling, setToggling] = useState<string | null>(null);

  const categories = [...new Set(services.map(s => s.category))];

  const filtered = services.filter(s => {
    const matchCat = categoryFilter === 'all' || s.category === categoryFilter;
    const matchActive = activeFilter === 'all'
      || (activeFilter === 'active' && s.is_active)
      || (activeFilter === 'inactive' && !s.is_active);
    const q = search.toLowerCase();
    const matchSearch = !q
      || (s.title_fr || '').toLowerCase().includes(q)
      || (s.title || '').toLowerCase().includes(q)
      || s.category.toLowerCase().includes(q);
    return matchCat && matchActive && matchSearch;
  });

  async function handleToggle(id: string, value: boolean) {
    setToggling(id);
    await onToggleActive(id, value);
    setToggling(null);
  }

  if (loading) {
    return (
      <div className="p-8 flex justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  const active = services.filter(s => s.is_active).length;

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-black text-slate-800">Gestion des services</h1>
        <p className="text-slate-500 text-sm mt-0.5">
          {active} service{active !== 1 ? 's' : ''} actif{active !== 1 ? 's' : ''} sur {services.length}
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Total services', value: services.length, color: '#1E3A5F' },
          { label: 'Actifs', value: active, color: '#047857' },
          { label: 'Désactivés', value: services.length - active, color: '#DC2626' },
        ].map(({ label, value, color }) => (
          <div key={label} className="bg-white border border-slate-100 rounded-2xl p-4 text-center">
            <p className="text-2xl font-black" style={{ color }}>{value}</p>
            <p className="text-xs text-slate-500 mt-0.5">{label}</p>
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
            placeholder="Rechercher un service..."
            className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#007F3B]/20 focus:border-[#007F3B] transition-all"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={e => setCategoryFilter(e.target.value)}
          className="text-sm border border-slate-200 rounded-xl px-3 py-2 focus:outline-none text-slate-700"
        >
          <option value="all">Toutes catégories</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{CATEGORY_META[cat]?.label || cat}</option>
          ))}
        </select>
        <div className="flex gap-2">
          {([['all', 'Tous'], ['active', 'Actifs'], ['inactive', 'Inactifs']] as const).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setActiveFilter(key)}
              className={`px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                activeFilter === key ? 'bg-[#0F2942] text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden">
        <div className="hidden md:grid grid-cols-12 gap-4 px-5 py-3 border-b border-slate-50 bg-slate-50/60">
          <div className="col-span-4 text-xs font-semibold text-slate-400 uppercase tracking-wide">Service</div>
          <div className="col-span-2 text-xs font-semibold text-slate-400 uppercase tracking-wide">Catégorie</div>
          <div className="col-span-2 text-xs font-semibold text-slate-400 uppercase tracking-wide">Délai</div>
          <div className="col-span-2 text-xs font-semibold text-slate-400 uppercase tracking-wide">Frais</div>
          <div className="col-span-2 text-xs font-semibold text-slate-400 uppercase tracking-wide">Statut</div>
        </div>
        <div className="divide-y divide-slate-50">
          {filtered.map(service => {
            const catMeta = CATEGORY_META[service.category] || { label: service.category, color: '#64748B', bg: '#F8FAFC' };
            return (
              <div key={service.id} className={`grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 px-5 py-4 items-center transition-colors ${
                !service.is_active ? 'opacity-60 bg-slate-50/50' : 'hover:bg-slate-50/30'
              }`}>
                <div className="col-span-1 md:col-span-4">
                  <p className="text-sm font-bold text-slate-800">{service.title_fr || service.title}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{service.slug}</p>
                </div>
                <div className="col-span-1 md:col-span-2">
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ color: catMeta.color, backgroundColor: catMeta.bg }}>
                    {catMeta.label}
                  </span>
                </div>
                <div className="col-span-1 md:col-span-2 flex items-center gap-1.5">
                  <Clock size={12} className="text-slate-400" />
                  <EditableField
                    value={service.processing_days}
                    type="days"
                    onSave={async (v) => { await onUpdateService(service.id, { processing_days: v }); }}
                  />
                </div>
                <div className="col-span-1 md:col-span-2 flex items-center gap-1.5">
                  <CreditCard size={12} className="text-slate-400" />
                  <EditableField
                    value={service.fee}
                    type="fee"
                    onSave={async (v) => { await onUpdateService(service.id, { fee: v }); }}
                  />
                </div>
                <div className="col-span-1 md:col-span-2 flex items-center gap-2">
                  <button
                    onClick={() => handleToggle(service.id, !service.is_active)}
                    disabled={toggling === service.id}
                    className="flex items-center gap-2 transition-all disabled:opacity-50"
                  >
                    {service.is_active ? (
                      <ToggleRight size={22} className="text-[#007F3B]" />
                    ) : (
                      <ToggleLeft size={22} className="text-slate-300" />
                    )}
                    <span className={`text-xs font-semibold ${service.is_active ? 'text-[#007F3B]' : 'text-slate-400'}`}>
                      {service.is_active ? 'Actif' : 'Inactif'}
                    </span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
