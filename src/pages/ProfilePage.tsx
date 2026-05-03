import React, { useState } from 'react';
import { User, Phone, MapPin, CreditCard, Calendar, CheckCircle, AlertCircle, Save, Shield } from 'lucide-react';
import { Profile } from '../types';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';

interface ProfilePageProps {
  profile: Profile | null;
  userEmail: string;
  onUpdate: (updates: Partial<Profile>) => Promise<{ error: unknown }>;
}

const REGIONS = [
  'Analamanga', 'Vakinankaratra', 'Itasy', 'Bongolava',
  'Haute Matsiatra', 'Amoron\'i Mania', 'Vatovavy Fitovinany', 'Ihorombe',
  'Atsimo-Atsinanana', 'Atsinanana', 'Analanjirofo', 'Alaotra-Mangoro',
  'Boeny', 'Sofia', 'Betsiboka', 'Melaky',
  'Atsimo-Andrefana', 'Androy', 'Anosy', 'Menabe',
  'Diana', 'Sava',
];

export function ProfilePage({ profile, userEmail, onUpdate }: ProfilePageProps) {
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    full_name: profile?.full_name || '',
    national_id: profile?.national_id || '',
    date_of_birth: profile?.date_of_birth || '',
    phone: profile?.phone || '',
    address: profile?.address || '',
    region: profile?.region || '',
  });

  function handleChange(field: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      setForm(prev => ({ ...prev, [field]: e.target.value }));
    };
  }

  async function handleSave() {
    setLoading(true);
    setError('');
    const { error } = await onUpdate(form);
    setLoading(false);
    if (error) {
      setError('Erreur lors de la mise à jour. Veuillez réessayer.');
    } else {
      setSaved(true);
      setEditing(false);
      setTimeout(() => setSaved(false), 3000);
    }
  }

  const completionFields = [
    { label: 'Nom complet', done: !!(profile?.full_name) },
    { label: 'Email', done: true },
    { label: 'Numéro CIN', done: !!(profile?.national_id) },
    { label: 'Date de naissance', done: !!(profile?.date_of_birth) },
    { label: 'Téléphone', done: !!(profile?.phone) },
    { label: 'Adresse', done: !!(profile?.address) },
    { label: 'Région', done: !!(profile?.region) },
  ];
  const completionPct = Math.round((completionFields.filter(f => f.done).length / completionFields.length) * 100);

  const displayName = profile?.full_name || userEmail.split('@')[0];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-black text-slate-800 mb-1">Mon profil</h1>
        <p className="text-slate-500">Gérez vos informations personnelles et la sécurité de votre compte.</p>
      </div>

      {saved && (
        <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-2xl mb-6">
          <CheckCircle size={18} className="text-green-600 flex-shrink-0" />
          <p className="text-sm font-medium text-green-700">Profil mis à jour avec succès !</p>
        </div>
      )}
      {error && (
        <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-100 rounded-2xl mb-6">
          <AlertCircle size={18} className="text-red-500 flex-shrink-0" />
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="space-y-4">
          <div className="bg-white border border-slate-100 rounded-2xl p-6 text-center">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#007F3B] to-[#005A2B] flex items-center justify-center mx-auto mb-4 text-white text-3xl font-black shadow-lg">
              {displayName.charAt(0).toUpperCase()}
            </div>
            <p className="font-bold text-slate-800 text-lg">{displayName}</p>
            <p className="text-slate-500 text-sm">{userEmail}</p>
            {profile?.is_verified ? (
              <div className="flex items-center justify-center gap-1.5 mt-3 text-xs text-[#047857] font-medium">
                <CheckCircle size={13} />
                Compte vérifié
              </div>
            ) : (
              <div className="flex items-center justify-center gap-1.5 mt-3 text-xs text-amber-600 font-medium">
                <AlertCircle size={13} />
                Vérification en attente
              </div>
            )}
          </div>

          <div className="bg-white border border-slate-100 rounded-2xl p-5">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-bold text-slate-700">Complétude du profil</p>
              <span className="text-sm font-black text-[#007F3B]">{completionPct}%</span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden mb-4">
              <div
                className="h-full bg-gradient-to-r from-[#007F3B] to-[#4ADE80] rounded-full transition-all duration-500"
                style={{ width: `${completionPct}%` }}
              />
            </div>
            <div className="space-y-2">
              {completionFields.map(({ label, done }) => (
                <div key={label} className="flex items-center gap-2 text-xs">
                  {done
                    ? <CheckCircle size={13} className="text-[#047857] flex-shrink-0" />
                    : <div className="w-3 h-3 rounded-full border-2 border-slate-300 flex-shrink-0" />
                  }
                  <span className={done ? 'text-slate-600' : 'text-slate-400'}>{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#0F2942] rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <Shield size={16} className="text-[#4ADE80]" />
              <p className="text-white font-bold text-sm">Sécurité</p>
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between text-slate-400">
                <span>Connexion SSL</span>
                <CheckCircle size={12} className="text-[#4ADE80]" />
              </div>
              <div className="flex items-center justify-between text-slate-400">
                <span>Données chiffrées</span>
                <CheckCircle size={12} className="text-[#4ADE80]" />
              </div>
              <div className="flex items-center justify-between text-slate-400">
                <span>Serveurs nationaux</span>
                <CheckCircle size={12} className="text-[#4ADE80]" />
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-slate-50">
              <h2 className="font-bold text-slate-800">Informations personnelles</h2>
              {!editing ? (
                <button
                  onClick={() => setEditing(true)}
                  className="text-sm font-semibold text-[#007F3B] hover:text-[#005A2B] transition-colors"
                >
                  Modifier
                </button>
              ) : (
                <div className="flex gap-2">
                  <button
                    onClick={() => { setEditing(false); setError(''); }}
                    className="text-sm font-semibold text-slate-500 hover:text-slate-700 transition-colors"
                  >
                    Annuler
                  </button>
                  <button
                    onClick={handleSave}
                    disabled={loading}
                    className="flex items-center gap-2 text-sm font-semibold bg-[#007F3B] text-white px-4 py-1.5 rounded-lg hover:bg-[#005A2B] transition-colors disabled:opacity-60"
                  >
                    {loading ? <LoadingSpinner size="sm" color="white" /> : <Save size={14} />}
                    Enregistrer
                  </button>
                </div>
              )}
            </div>

            <div className="p-6 space-y-5">
              {[
                { label: 'Nom complet', icon: User, field: 'full_name' as const, type: 'text', placeholder: 'Jean Rakoto' },
                { label: 'Numéro CIN', icon: CreditCard, field: 'national_id' as const, type: 'text', placeholder: 'XXX XXX XXX XXX' },
                { label: 'Date de naissance', icon: Calendar, field: 'date_of_birth' as const, type: 'date', placeholder: '' },
                { label: 'Téléphone', icon: Phone, field: 'phone' as const, type: 'tel', placeholder: '+261 XX XXX XX XX' },
                { label: 'Adresse', icon: MapPin, field: 'address' as const, type: 'text', placeholder: 'Rue des Baobabs, Antananarivo' },
              ].map(({ label, icon: Icon, field, type, placeholder }) => (
                <div key={field}>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">
                    {label}
                  </label>
                  {editing ? (
                    <div className="relative">
                      <Icon size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type={type}
                        value={form[field]}
                        onChange={handleChange(field)}
                        placeholder={placeholder}
                        className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#007F3B]/20 focus:border-[#007F3B] transition-all"
                      />
                    </div>
                  ) : (
                    <div className="flex items-center gap-3 py-2.5">
                      <Icon size={15} className="text-slate-400 flex-shrink-0" />
                      <p className={`text-sm ${form[field] ? 'text-slate-800 font-medium' : 'text-slate-400 italic'}`}>
                        {form[field] || 'Non renseigné'}
                      </p>
                    </div>
                  )}
                </div>
              ))}

              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">
                  Région
                </label>
                {editing ? (
                  <select
                    value={form.region}
                    onChange={handleChange('region')}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#007F3B]/20 focus:border-[#007F3B] transition-all"
                  >
                    <option value="">Sélectionner une région...</option>
                    {REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                ) : (
                  <div className="flex items-center gap-3 py-2.5">
                    <MapPin size={15} className="text-slate-400 flex-shrink-0" />
                    <p className={`text-sm ${form.region ? 'text-slate-800 font-medium' : 'text-slate-400 italic'}`}>
                      {form.region || 'Non renseignée'}
                    </p>
                  </div>
                )}
              </div>

              <div className="border-t border-slate-50 pt-5">
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">
                  Adresse email
                </label>
                <div className="flex items-center gap-3 py-2.5">
                  <p className="text-sm text-slate-800 font-medium">{userEmail}</p>
                  <span className="text-xs px-2 py-0.5 bg-green-100 text-green-700 rounded-full font-medium">Vérifiée</span>
                </div>
                <p className="text-xs text-slate-400 mt-1">L'adresse email ne peut pas être modifiée depuis ce portail.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
