import React, { useState } from 'react';
import { Search, Filter, Clock, CreditCard, ChevronRight, FileText } from 'lucide-react';
import { Service, CATEGORY_META, Page } from '../types';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { useServiceSearch } from '../hooks/useServiceSearch';
import { useServiceRouting } from '../hooks/useServiceRouting';

interface ServicesPageProps {
  services: Service[];
  loading: boolean;
  onNavigate: (page: Page, data?: unknown) => void;
}

const CATEGORIES = [
  { key: 'all', label: 'Tous' },
  { key: 'civil', label: 'État Civil' },
  { key: 'identity', label: 'Identité' },
  { key: 'finance', label: 'Fiscalité' },
  { key: 'education', label: 'Éducation' },
  { key: 'economy', label: 'Entreprise' },
  { key: 'property', label: 'Foncier' },
  { key: 'justice', label: 'Justice' },
  { key: 'social', label: 'Social' },
  { key: 'transport', label: 'Transport' },
];

function formatFee(fee: number) {
  if (fee === 0) return 'Gratuit';
  return `${fee.toLocaleString('fr-FR')} Ar`;
}

export function ServicesPage({ services, loading, onNavigate }: ServicesPageProps) {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const { suggest, search: searchServices } = useServiceSearch(services);
  const { optimalService } = useServiceRouting(services, 'dummy-location');
  const suggestions = search ? suggest(search) : [];

  const filtered = (search ? searchServices(search) : services).filter(s => {
    const matchCat = activeCategory === 'all' || s.category === activeCategory;
    return matchCat;
  });

  const groupedByCategory = filtered.reduce((acc, service) => {
    if (!acc[service.category]) acc[service.category] = [];
    acc[service.category].push(service);
    return acc;
  }, {} as Record<string, Service[]>);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-black text-slate-800 mb-1">Catalogue de services</h1>
        <p className="text-slate-500">Trouvez et soumettez votre demande administrative en quelques minutes.</p>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-4 mb-6 flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Rechercher un service..."
            className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#007F3B]/20 focus:border-[#007F3B] transition-all"
          />
          {suggestions.length > 0 && (
            <div className="mt-2 border border-slate-200 rounded-xl bg-white max-h-40 overflow-y-auto">
              {suggestions.slice(0, 8).map(s => (
                <button
                  key={s}
                  onClick={() => setSearch(s)}
                  className="w-full text-left px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Filter size={14} />
          <span className="font-medium">{filtered.length} service{filtered.length !== 1 ? 's' : ''}</span>
        </div>
      </div>

      {optimalService && (
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
              <FileText size={16} className="text-blue-600" />
            </div>
            <div>
              <p className="text-sm font-semibold text-blue-800">Service recommandé</p>
              <p className="text-xs text-blue-600">{optimalService.title_fr || optimalService.title}</p>
            </div>
            <button
              onClick={() => onNavigate('service-detail', optimalService)}
              className="ml-auto text-sm text-blue-600 hover:text-blue-800 font-medium"
            >
              Voir →
            </button>
          </div>
        </div>
      )}

      <div className="flex gap-2 overflow-x-auto pb-3 mb-8 scrollbar-hide">
        {CATEGORIES.map(cat => (
          <button
            key={cat.key}
            onClick={() => setActiveCategory(cat.key)}
            className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-150 ${
              activeCategory === cat.key
                ? 'bg-[#007F3B] text-white shadow-md shadow-[#007F3B]/20'
                : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-800'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {search || activeCategory !== 'all' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(service => (
            <ServiceCard key={service.id} service={service} onNavigate={onNavigate} />
          ))}
        </div>
      ) : (
        <div className="space-y-10">
          {Object.entries(groupedByCategory).map(([category, svcs]) => {
            const meta = CATEGORY_META[category] || { label: category, color: '#1E3A5F', bg: '#EFF6FF' };
            return (
              <div key={category}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: meta.bg }}>
                    <FileText size={16} style={{ color: meta.color }} />
                  </div>
                  <h2 className="font-bold text-slate-800 text-lg">{meta.label}</h2>
                  <span className="text-xs font-medium text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
                    {svcs.length} service{svcs.length !== 1 ? 's' : ''}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {svcs.map(service => (
                    <ServiceCard key={service.id} service={service} onNavigate={onNavigate} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {filtered.length === 0 && (
        <div className="text-center py-20">
          <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Search size={24} className="text-slate-300" />
          </div>
          <p className="text-slate-500 font-medium">Aucun service trouvé</p>
          <p className="text-slate-400 text-sm mt-1">Essayez d'autres termes de recherche.</p>
        </div>
      )}
    </div>
  );
}

function ServiceCard({ service, onNavigate }: { service: Service; onNavigate: (page: Page, data?: unknown) => void }) {
  const meta = CATEGORY_META[service.category] || { label: service.category, color: '#1E3A5F', bg: '#EFF6FF' };

  return (
    <button
      onClick={() => onNavigate('service-detail', service)}
      className="group bg-white border border-slate-100 hover:border-slate-200 rounded-2xl p-5 text-left hover:shadow-lg transition-all duration-300 w-full"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="w-11 h-11 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200" style={{ backgroundColor: meta.bg }}>
          <FileText size={20} style={{ color: meta.color }} />
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ color: meta.color, backgroundColor: meta.bg }}>
          {meta.label}
        </span>
      </div>
      <h3 className="font-bold text-slate-800 text-sm mb-1 group-hover:text-[#007F3B] transition-colors">
        {service.title_fr || service.title}
      </h3>
      <p className="text-slate-500 text-xs leading-relaxed mb-4 line-clamp-2">
        {service.description_fr || service.description}
      </p>
      <div className="flex items-center justify-between">
        <div className="flex gap-3">
          <div className="flex items-center gap-1 text-xs text-slate-400">
            <Clock size={11} />
            <span>{service.processing_days}j</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-slate-400">
            <CreditCard size={11} />
            <span>{formatFee(service.fee)}</span>
          </div>
        </div>
        <ChevronRight size={14} className="text-slate-300 group-hover:text-[#007F3B] group-hover:translate-x-1 transition-all" />
      </div>
    </button>
  );
}
