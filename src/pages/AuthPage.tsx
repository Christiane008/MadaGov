import React, { useState } from 'react';
import { Eye, EyeOff, Mail, Lock, User, ArrowLeft, CheckCircle, AlertCircle } from 'lucide-react';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { AuthMode } from '../types';

interface AuthPageProps {
  mode: AuthMode;
  onModeChange: (mode: AuthMode) => void;
  onSignIn: (email: string, password: string) => Promise<{ error: unknown }>;
  onSignUp: (email: string, password: string, fullName: string) => Promise<{ error: unknown }>;
  onBack: () => void;
}

export function AuthPage({ mode, onModeChange, onSignIn, onSignUp, onBack }: AuthPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      if (mode === 'login') {
        const { error } = await onSignIn(email, password);
        if (error) setError('Email ou mot de passe incorrect.');
      } else {
        if (!fullName.trim()) { setError('Veuillez entrer votre nom complet.'); return; }
        if (password.length < 6) { setError('Le mot de passe doit contenir au moins 6 caractères.'); return; }
        const { error } = await onSignUp(email, password, fullName);
        if (error) {
          const msg = (error as { message?: string })?.message || '';
          if (msg.includes('already registered')) setError('Cet email est déjà utilisé.');
          else setError('Erreur lors de la création du compte. Veuillez réessayer.');
        } else {
          setSuccess('Compte créé avec succès! Vous êtes maintenant connecté.');
        }
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0F2942] via-[#0F3D2A] to-[#0F2942] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-slate-300 hover:text-white mb-8 transition-colors text-sm"
        >
          <ArrowLeft size={16} />
          Retour à l'accueil
        </button>

        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-xl overflow-hidden shadow-lg">
            <div className="w-full h-full grid grid-rows-3">
              <div className="bg-[#FC3D32]" />
              <div className="bg-white" />
              <div className="bg-[#007F3B]" />
            </div>
          </div>
          <div>
            <p className="text-white font-bold text-lg leading-tight">Madagascar Numérique</p>
            <p className="text-slate-400 text-xs">Portail e-Gouvernement 2035</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="flex border-b border-slate-100">
            <button
              onClick={() => onModeChange('login')}
              className={`flex-1 py-4 text-sm font-semibold transition-colors ${
                mode === 'login'
                  ? 'text-[#007F3B] border-b-2 border-[#007F3B] bg-[#007F3B]/5'
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              Connexion
            </button>
            <button
              onClick={() => onModeChange('register')}
              className={`flex-1 py-4 text-sm font-semibold transition-colors ${
                mode === 'register'
                  ? 'text-[#007F3B] border-b-2 border-[#007F3B] bg-[#007F3B]/5'
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              Créer un compte
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-5">
            <div>
              <h2 className="text-xl font-bold text-slate-800">
                {mode === 'login' ? 'Bienvenue' : 'Créer votre compte citoyen'}
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                {mode === 'login'
                  ? 'Accédez à vos services gouvernementaux en ligne.'
                  : 'Rejoignez le portail numérique de Madagascar.'}
              </p>
            </div>

            {error && (
              <div className="flex items-start gap-3 p-3 bg-red-50 border border-red-100 rounded-lg">
                <AlertCircle size={16} className="text-red-500 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}
            {success && (
              <div className="flex items-start gap-3 p-3 bg-green-50 border border-green-100 rounded-lg">
                <CheckCircle size={16} className="text-green-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-green-700">{success}</p>
              </div>
            )}

            {mode === 'register' && (
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-2">
                  Nom complet
                </label>
                <div className="relative">
                  <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={fullName}
                    onChange={e => setFullName(e.target.value)}
                    placeholder="Jean Rakoto"
                    className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-[#007F3B]/30 focus:border-[#007F3B] transition-all"
                    required
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-2">
                Adresse email
              </label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="jean.rakoto@gmail.com"
                  className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-[#007F3B]/30 focus:border-[#007F3B] transition-all"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-2">
                Mot de passe
              </label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder={mode === 'register' ? 'Minimum 6 caractères' : '••••••••'}
                  className="w-full pl-10 pr-12 py-3 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-[#007F3B]/30 focus:border-[#007F3B] transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-[#007F3B] hover:bg-[#005A2B] text-white font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-[#007F3B]/20 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <LoadingSpinner size="sm" color="white" />
              ) : (
                mode === 'login' ? 'Se connecter' : 'Créer mon compte'
              )}
            </button>

            {mode === 'register' && (
              <p className="text-xs text-slate-400 text-center leading-relaxed">
                En créant un compte, vous acceptez les{' '}
                <span className="text-[#007F3B] cursor-pointer hover:underline">conditions d'utilisation</span>{' '}
                et la{' '}
                <span className="text-[#007F3B] cursor-pointer hover:underline">politique de confidentialité</span>.
              </p>
            )}
          </form>
        </div>

        <div className="mt-6 flex items-center justify-center gap-4 text-xs text-slate-400">
          <span className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
            Connexion sécurisée
          </span>
          <span className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
            Données protégées
          </span>
          <span className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
            Service officiel
          </span>
        </div>
      </div>
    </div>
  );
}
