import React from 'react';
import { Shield, Phone, Mail, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#0F2942] text-slate-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg overflow-hidden shadow-md">
                <div className="w-full h-full grid grid-rows-3">
                  <div className="bg-[#FC3D32]" />
                  <div className="bg-white" />
                  <div className="bg-[#007F3B]" />
                </div>
              </div>
              <div>
                <p className="text-white font-bold text-base leading-tight">Madagascar Numérique</p>
                <p className="text-slate-400 text-xs">Portail e-Gouvernement 2035</p>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              La plateforme officielle de dématérialisation des services publics malgaches.
              Accessible partout, à tout moment, pour tous les citoyens.
            </p>
            <div className="flex items-center gap-2 mt-4 text-xs text-slate-500">
              <Shield size={13} />
              <span>Connexion sécurisée SSL — Données chiffrées</span>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              {['État Civil', 'Identité', 'Fiscalité', 'Éducation', 'Entreprise', 'Transport'].map(s => (
                <li key={s} className="text-slate-400 hover:text-white cursor-pointer transition-colors">{s}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-slate-400">
                <Phone size={13} className="text-[#007F3B]" />
                <span>+261 20 22 123 45</span>
              </li>
              <li className="flex items-center gap-2 text-slate-400">
                <Mail size={13} className="text-[#007F3B]" />
                <span>contact@gov.mg</span>
              </li>
              <li className="flex items-start gap-2 text-slate-400">
                <MapPin size={13} className="text-[#007F3B] flex-shrink-0 mt-0.5" />
                <span>Antananarivo 101, Madagascar</span>
              </li>
            </ul>
            <div className="mt-4 grid grid-cols-2 gap-1">
              <div className="bg-[#007F3B]/20 rounded text-center py-1.5 text-xs text-[#4ADE80]">Lundi–Vendredi</div>
              <div className="bg-[#007F3B]/20 rounded text-center py-1.5 text-xs text-[#4ADE80]">08h00–17h00</div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-700 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-500">
            © 2035 République de Madagascar — Ministère du Numérique. Tous droits réservés.
          </p>
          <div className="flex gap-4 text-xs text-slate-500">
            <span className="hover:text-white cursor-pointer transition-colors">Politique de confidentialité</span>
            <span className="hover:text-white cursor-pointer transition-colors">Conditions d'utilisation</span>
            <span className="hover:text-white cursor-pointer transition-colors">Accessibilité</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
