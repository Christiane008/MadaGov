import React, { useState } from 'react';
import { Bell, Menu, X, ChevronDown, LogOut, LayoutDashboard, FileText, Settings } from 'lucide-react';
import { Page } from '../../types';
import { Profile } from '../../types';

interface HeaderProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  onSignOut: () => void;
  profile: Profile | null;
  unreadCount: number;
  userEmail: string;
  isAdmin: boolean;
  onOpenAdmin: () => void;
}

export function Header({ currentPage, onNavigate, onSignOut, profile, unreadCount, userEmail, isAdmin, onOpenAdmin }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const navItems: { label: string; page: Page }[] = [
    { label: 'Tableau de bord', page: 'dashboard' },
    { label: 'Services', page: 'services' },
    { label: 'Mes demandes', page: 'applications' },
    { label: 'Suivi', page: 'tracking' },
  ];

  const displayName = profile?.full_name || userEmail.split('@')[0];

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <button
            onClick={() => onNavigate('dashboard')}
            className="flex items-center gap-3 group"
          >
            <div className="w-9 h-9 rounded-lg overflow-hidden flex-shrink-0 shadow-sm">
              <div className="w-full h-full grid grid-rows-3">
                <div className="bg-[#FC3D32]" />
                <div className="bg-white" />
                <div className="bg-[#007F3B]" />
              </div>
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-bold text-slate-800 leading-tight group-hover:text-[#007F3B] transition-colors">
                Madagascar Numérique
              </p>
              <p className="text-xs text-slate-400 leading-tight">Portail e-Gouvernement 2035</p>
            </div>
          </button>

          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map(item => (
              <button
                key={item.page}
                onClick={() => onNavigate(item.page)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
                  currentPage === item.page
                    ? 'bg-[#007F3B]/10 text-[#007F3B]'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-800'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onNavigate('notifications')}
              className="relative w-9 h-9 flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition-colors"
            >
              <Bell size={18} />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-[#FC3D32] text-white text-xs rounded-full flex items-center justify-center font-bold leading-none">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </button>

            <div className="relative">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-lg hover:bg-slate-100 transition-colors"
              >
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#007F3B] to-[#005A2B] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                  {displayName.charAt(0).toUpperCase()}
                </div>
                <span className="hidden sm:block text-sm font-medium text-slate-700 max-w-[120px] truncate">
                  {displayName}
                </span>
                <ChevronDown size={14} className="text-slate-400 hidden sm:block" />
              </button>

              {profileOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setProfileOpen(false)} />
                  <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-lg border border-slate-200 py-2 z-20">
                    <div className="px-4 py-2 border-b border-slate-100">
                      <p className="text-sm font-semibold text-slate-800 truncate">{displayName}</p>
                      <p className="text-xs text-slate-400 truncate">{userEmail}</p>
                    </div>
                    <button
                      onClick={() => { onNavigate('dashboard'); setProfileOpen(false); }}
                      className="w-full flex items-center gap-3 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-800 transition-colors"
                    >
                      <LayoutDashboard size={15} />
                      Tableau de bord
                    </button>
                    <button
                      onClick={() => { onNavigate('profile'); setProfileOpen(false); }}
                      className="w-full flex items-center gap-3 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-800 transition-colors"
                    >
                      <Settings size={15} />
                      Mon profil
                    </button>
                    <button
                      onClick={() => { onNavigate('applications'); setProfileOpen(false); }}
                      className="w-full flex items-center gap-3 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-800 transition-colors"
                    >
                      <FileText size={15} />
                      Mes demandes
                    </button>
                    {isAdmin && (
                      <button
                        onClick={() => { onOpenAdmin(); setProfileOpen(false); }}
                        className="w-full flex items-center gap-3 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-800 transition-colors"
                      >
                        <LayoutDashboard size={15} />
                        Admin
                      </button>
                    )}
                    <div className="border-t border-slate-100 mt-1 pt-1">
                      <button
                        onClick={onSignOut}
                        className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                      >
                        <LogOut size={15} />
                        Déconnexion
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>

            <button
              className="lg:hidden w-9 h-9 flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="lg:hidden border-t border-slate-100 py-3 space-y-1">
            {navItems.map(item => (
              <button
                key={item.page}
                onClick={() => { onNavigate(item.page); setMenuOpen(false); }}
                className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  currentPage === item.page
                    ? 'bg-[#007F3B]/10 text-[#007F3B]'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
