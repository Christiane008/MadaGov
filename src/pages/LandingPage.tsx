import { useState, useEffect } from 'react';
import {
  Shield, FileText, Clock, Users, Star, ChevronRight, ArrowRight, CheckCircle,
  Smartphone, Globe, Lock, Zap, BarChart3, Award, Building2, GraduationCap,
  Receipt, MapPin, Briefcase, Car, Heart, Play, TrendingUp
} from 'lucide-react';
import { AuthMode } from '../types';

interface LandingPageProps {
  onGetStarted: (mode: AuthMode) => void;
}

const SERVICES = [
  { icon: Shield, label: 'État Civil', desc: 'Actes de naissance, mariage, décès', color: '#1E3A5F', bg: '#EFF6FF', count: 4 },
  { icon: FileText, label: 'Identité', desc: 'CNI, passeport, extrait judiciaire', color: '#047857', bg: '#ECFDF5', count: 3 },
  { icon: Receipt, label: 'Fiscalité', desc: 'Déclarations, NIF, quittances', color: '#B45309', bg: '#FFFBEB', count: 5 },
  { icon: GraduationCap, label: 'Éducation', desc: 'Inscriptions, diplômes, bourses', color: '#1D4ED8', bg: '#EFF6FF', count: 6 },
  { icon: Briefcase, label: 'Entreprise', desc: 'Création, licences, registre', color: '#7C3AED', bg: '#F5F3FF', count: 8 },
  { icon: MapPin, label: 'Foncier', desc: 'Titres fonciers, permis de construire', color: '#92400E', bg: '#FEF3C7', count: 4 },
  { icon: Car, label: 'Transport', desc: 'Permis de conduire, immatriculation', color: '#D97706', bg: '#FFFBEB', count: 3 },
  { icon: Heart, label: 'Santé', desc: 'CNAPS, certificats, couverture sociale', color: '#DC2626', bg: '#FEF2F2', count: 5 },
];

const STEPS = [
  {
    step: '01',
    title: 'Créez votre compte citoyen',
    desc: 'Inscrivez-vous gratuitement avec votre email. Votre identité numérique unique pour tous les services.',
    icon: Users,
  },
  {
    step: '02',
    title: 'Choisissez votre service',
    desc: 'Parcourez le catalogue de 54 services publics dématérialisés et sélectionnez celui dont vous avez besoin.',
    icon: FileText,
  },
  {
    step: '03',
    title: 'Soumettez votre demande',
    desc: 'Remplissez le formulaire en ligne, joignez vos documents numérisés et soumettez en un clic.',
    icon: Zap,
  },
  {
    step: '04',
    title: 'Suivez et recevez',
    desc: 'Suivez l\'avancement en temps réel et recevez votre document officiel directement dans votre espace.',
    icon: CheckCircle,
  },
];

const STATS = [
  { value: '54', label: 'Services disponibles', icon: Globe, suffix: '' },
  { value: '2.8M', label: 'Citoyens enregistrés', icon: Users, suffix: '+' },
  { value: '72h', label: 'Délai moyen de traitement', icon: Clock, suffix: '' },
  { value: '94', label: 'Satisfaction citoyenne', icon: Star, suffix: '%' },
];

const TESTIMONIALS = [
  {
    name: 'Rova Rasoamanarivo',
    role: 'Commerçante, Antananarivo',
    text: 'J\'ai créé mon entreprise en 10 jours sans quitter mon bureau. Ce qui prenait 3 mois de déplacements est maintenant réglé en quelques clics.',
    avatar: 'R',
    rating: 5,
  },
  {
    name: 'Jean-Pierre Rakotobe',
    role: 'Enseignant, Fianarantsoa',
    text: 'Mon acte de naissance pour le concours était prêt en 48h. Le suivi en temps réel élimine complètement l\'anxiété de l\'attente.',
    avatar: 'J',
    rating: 5,
  },
  {
    name: 'Mialisoa Andriantsoa',
    role: 'Ingénieure, Toamasina',
    text: 'La reconnaissance de mon diplôme étranger a été traitée sans aucun déplacement. Madagascar a vraiment changé avec ce portail.',
    avatar: 'M',
    rating: 5,
  },
];

function AnimatedCounter({ value, suffix }: { value: string; suffix: string }) {
  return (
    <span className="text-4xl sm:text-5xl font-black text-white">
      {value}{suffix}
    </span>
  );
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial(prev => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg overflow-hidden shadow-sm">
              <div className="w-full h-full grid grid-rows-3">
                <div className="bg-[#FC3D32]" />
                <div className="bg-white border-y border-slate-100" />
                <div className="bg-[#007F3B]" />
              </div>
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800 leading-tight">Madagascar Numérique</p>
              <p className="text-xs text-slate-400 leading-tight">Portail e-Gouvernement 2035</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => onGetStarted('login')}
              className="hidden sm:block text-sm font-medium text-slate-600 hover:text-slate-800 transition-colors px-4 py-2"
            >
              Connexion
            </button>
            <button
              onClick={() => onGetStarted('register')}
              className="bg-[#007F3B] hover:bg-[#005A2B] text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-all duration-200 shadow-lg shadow-[#007F3B]/20"
            >
              Commencer
            </button>
          </div>
        </div>
      </header>

      <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-[#0A1E35] via-[#0F2942] to-[#0A2B1A] pt-16">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#007F3B]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#FC3D32]/8 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#1E3A5F]/20 rounded-full blur-3xl" />
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.04) 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#007F3B]/20 border border-[#007F3B]/30 rounded-full px-4 py-1.5 mb-6">
              <div className="w-2 h-2 rounded-full bg-[#4ADE80] animate-pulse" />
              <span className="text-xs font-semibold text-[#4ADE80] uppercase tracking-widest">Madagascar 2035</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.05] mb-6">
              Le gouvernement
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4ADE80] to-[#22D3EE]">
                dans votre poche.
              </span>
            </h1>

            <p className="text-lg text-slate-300 leading-relaxed mb-8 max-w-lg">
              Tous vos actes officiels, déclarations et demandes administratives —
              traités en ligne, sécurisés, sans file d'attente. Madagascar entre dans l'ère numérique.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button
                onClick={() => onGetStarted('register')}
                className="flex items-center justify-center gap-2 bg-[#007F3B] hover:bg-[#005A2B] text-white font-bold px-8 py-4 rounded-2xl transition-all duration-200 shadow-xl shadow-[#007F3B]/30 text-base group"
              >
                Créer mon compte gratuit
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => onGetStarted('login')}
                className="flex items-center justify-center gap-2 border border-white/20 hover:border-white/40 text-white font-semibold px-8 py-4 rounded-2xl transition-all duration-200 hover:bg-white/5 text-base"
              >
                <Play size={16} className="fill-current" />
                Se connecter
              </button>
            </div>

            <div className="flex flex-wrap gap-6">
              {[
                { icon: Lock, text: 'Sécurisé & chiffré' },
                { icon: Smartphone, text: 'Mobile-first' },
                { icon: Globe, text: 'Disponible 24/7' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-slate-400 text-sm">
                  <Icon size={14} className="text-[#4ADE80]" />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-[#007F3B]/20 to-[#1E3A5F]/20 rounded-3xl blur-xl" />
              <div className="relative bg-white/5 backdrop-blur border border-white/10 rounded-3xl p-6 space-y-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white font-bold text-sm">Mes demandes récentes</span>
                  <div className="flex gap-1">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                </div>
                {[
                  { title: 'Carte Nationale d\'Identité', ref: 'MDG-2035-7K2X', status: 'Approuvée', statusColor: '#4ADE80', statusBg: '#064E3B', days: 'Il y a 2 jours' },
                  { title: 'Déclaration Fiscale 2034', ref: 'MDG-2035-9M4P', status: 'En révision', statusColor: '#60A5FA', statusBg: '#1E3A5F', days: 'Il y a 5 jours' },
                  { title: 'Acte de naissance', ref: 'MDG-2035-3B8R', status: 'Complétée', statusColor: '#86EFAC', statusBg: '#064E3B', days: 'Il y a 1 semaine' },
                ].map((item, i) => (
                  <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/8 transition-colors">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-white text-sm font-medium">{item.title}</p>
                        <p className="text-slate-400 text-xs mt-0.5 font-mono">{item.ref}</p>
                      </div>
                      <span
                        className="text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap flex-shrink-0"
                        style={{ color: item.statusColor, backgroundColor: item.statusBg }}
                      >
                        {item.status}
                      </span>
                    </div>
                    <p className="text-slate-500 text-xs mt-2">{item.days}</p>
                  </div>
                ))}
                <div className="bg-gradient-to-r from-[#007F3B]/20 to-[#005A2B]/20 border border-[#007F3B]/30 rounded-xl p-4 flex items-center gap-3">
                  <div className="w-8 h-8 bg-[#007F3B] rounded-lg flex items-center justify-center">
                    <TrendingUp size={16} className="text-white" />
                  </div>
                  <div>
                    <p className="text-white text-xs font-semibold">Temps économisé</p>
                    <p className="text-[#4ADE80] text-sm font-bold">23 heures de file d'attente</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 60L1440 60L1440 20C1440 20 1080 0 720 0C360 0 0 20 0 20L0 60Z" fill="white" />
          </svg>
        </div>
      </section>

      <section className="py-6 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map(({ value, label, suffix }) => (
              <div key={label} className="text-center">
                <AnimatedCounter value={value} suffix={suffix} />
                <p className="text-slate-500 text-sm mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-[#007F3B]/10 border border-[#007F3B]/20 rounded-full px-4 py-1.5 mb-4">
              <Globe size={13} className="text-[#007F3B]" />
              <span className="text-xs font-semibold text-[#007F3B] uppercase tracking-widest">Catalogue de services</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-800 mb-4">
              54 services publics, <span className="text-[#007F3B]">100% en ligne</span>
            </h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto">
              De la naissance à la retraite, gérez toute votre vie administrative depuis un seul portail sécurisé.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SERVICES.map(({ icon: Icon, label, desc, color, bg, count }) => (
              <div
                key={label}
                className="bg-white rounded-2xl p-6 border border-slate-100 hover:border-slate-200 hover:shadow-lg transition-all duration-300 cursor-pointer group"
                onClick={() => onGetStarted('register')}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200"
                  style={{ backgroundColor: bg }}
                >
                  <Icon size={22} style={{ color }} />
                </div>
                <h3 className="font-bold text-slate-800 text-base mb-1">{label}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-3">{desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-400">{count} services</span>
                  <ChevronRight size={14} className="text-slate-300 group-hover:text-[#007F3B] group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <button
              onClick={() => onGetStarted('register')}
              className="inline-flex items-center gap-2 bg-[#0F2942] hover:bg-[#1E3A5F] text-white font-semibold px-8 py-4 rounded-2xl transition-all duration-200 shadow-lg group"
            >
              Accéder à tous les services
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-black text-slate-800 mb-4">
              Simple comme <span className="text-[#007F3B]">bonjour</span>
            </h2>
            <p className="text-slate-500 text-lg">Quatre étapes pour régler n'importe quelle démarche administrative.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {STEPS.map(({ step, title, desc, icon: Icon }, index) => (
              <div key={step} className="relative">
                {index < STEPS.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-[#007F3B]/20 to-transparent z-0 -translate-x-4" />
                )}
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#007F3B] to-[#005A2B] flex items-center justify-center shadow-lg shadow-[#007F3B]/25">
                      <Icon size={22} className="text-white" />
                    </div>
                    <span className="text-5xl font-black text-slate-100 select-none">{step}</span>
                  </div>
                  <h3 className="font-bold text-slate-800 text-lg mb-2">{title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-[#0F2942] to-[#0A2B1A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-6">
                <Award size={13} className="text-[#4ADE80]" />
                <span className="text-xs font-semibold text-[#4ADE80] uppercase tracking-widest">Confiance & Sécurité</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-white mb-6">
                La sécurité au niveau des standards internationaux
              </h2>
              <p className="text-slate-300 text-lg leading-relaxed mb-8">
                Nos infrastructures répondent aux exigences de cybersécurité de l'Union Africaine.
                Vos données personnelles sont protégées par chiffrement AES-256.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Lock, title: 'Chiffrement AES-256', desc: 'Données cryptées en transit et au repos' },
                  { icon: Shield, title: 'Authentification 2FA', desc: 'Double vérification d\'identité' },
                  { icon: Building2, title: 'Hébergement local', desc: 'Serveurs à Antananarivo' },
                  { icon: BarChart3, title: 'Audit permanent', desc: 'Contrôle en temps réel' },
                ].map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="bg-white/5 border border-white/10 rounded-xl p-4">
                    <Icon size={18} className="text-[#4ADE80] mb-2" />
                    <p className="text-white text-sm font-semibold">{title}</p>
                    <p className="text-slate-400 text-xs mt-1">{desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {TESTIMONIALS.map((t, i) => (
                <div
                  key={i}
                  className={`bg-white/5 border rounded-2xl p-6 transition-all duration-500 cursor-pointer ${
                    i === activeTestimonial
                      ? 'border-[#007F3B]/50 bg-[#007F3B]/10 scale-[1.02]'
                      : 'border-white/10 hover:border-white/20'
                  }`}
                  onClick={() => setActiveTestimonial(i)}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#007F3B] to-[#1E3A5F] flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                      {t.avatar}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-white font-semibold text-sm">{t.name}</span>
                        <div className="flex gap-0.5">
                          {Array.from({ length: t.rating }).map((_, j) => (
                            <Star key={j} size={10} className="text-yellow-400 fill-current" />
                          ))}
                        </div>
                      </div>
                      <p className="text-slate-400 text-xs mb-2">{t.role}</p>
                      <p className="text-slate-300 text-sm leading-relaxed">"{t.text}"</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-[#007F3B] to-[#005A2B]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-1.5 mb-6">
            <Zap size={13} className="text-white" />
            <span className="text-xs font-semibold text-white uppercase tracking-widest">Commencez maintenant</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
            Prêt à simplifier votre vie administrative ?
          </h2>
          <p className="text-green-100 text-lg mb-10 max-w-2xl mx-auto">
            Rejoignez 2.8 millions de Malgaches qui ont déjà adopté le portail numérique. Gratuit, rapide, officiel.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onGetStarted('register')}
              className="flex items-center justify-center gap-2 bg-white text-[#007F3B] font-bold px-10 py-4 rounded-2xl transition-all duration-200 hover:bg-green-50 shadow-xl text-base group"
            >
              Créer mon compte gratuit
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => onGetStarted('login')}
              className="flex items-center justify-center gap-2 border-2 border-white/40 hover:border-white text-white font-semibold px-10 py-4 rounded-2xl transition-all duration-200 hover:bg-white/10 text-base"
            >
              J'ai déjà un compte
            </button>
          </div>
        </div>
      </section>

      <footer className="bg-[#0F2942] text-slate-400 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-md overflow-hidden">
              <div className="w-full h-full grid grid-rows-3">
                <div className="bg-[#FC3D32]" />
                <div className="bg-white" />
                <div className="bg-[#007F3B]" />
              </div>
            </div>
            <span className="text-sm text-slate-500">© 2035 République de Madagascar</span>
          </div>
          <div className="flex gap-6 text-xs">
            <span className="hover:text-white cursor-pointer transition-colors">Confidentialité</span>
            <span className="hover:text-white cursor-pointer transition-colors">Conditions</span>
            <span className="hover:text-white cursor-pointer transition-colors">Accessibilité</span>
            <span className="hover:text-white cursor-pointer transition-colors">Contact</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
