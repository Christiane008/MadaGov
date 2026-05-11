import React from 'react';
import {
  LayoutDashboard, FileText, Users, Settings, BarChart3,
  ChevronRight, LogOut, Shield, Menu, X
} from 'lucide-react';
import { AdminPage, AdminRole, ROLE_META } from '../../types';

interface AdminSidebarProps {
  currentPage: AdminPage;
  onNavigate: (page: AdminPage) => void;
  onExitAdmin: () => void;
  onSignOut: () => void;
  adminRole: AdminRole;
  collapsed: boolean;
  onToggle: () => void;
}

const NAV_ITEMS: { page: AdminPage; label: string; icon: typeof LayoutDashboard; roles: AdminRole['role'][] }[] = [
  { page: 'admin-dashboard', label: 'Tableau de bord', icon: LayoutDashboard, roles: ['super_admin', 'manager', 'agent', 'viewer'] },
  { page: 'admin-applications', label: 'Demandes', icon: FileText, roles: ['super_admin', 'manager', 'agent', 'viewer'] },
  { page: 'admin-citizens', label: 'Citoyens', icon: Users, roles: ['super_admin', 'manager', 'agent', 'viewer'] },
  { page: 'admin-services', label: 'Services', icon: Settings, roles: ['super_admin', 'manager'] },
  { page: 'admin-reports', label: 'Rapports', icon: BarChart3, roles: ['super_admin', 'manager'] },
];

export function AdminSidebar({
  currentPage, onNavigate, onExitAdmin, onSignOut, adminRole, collapsed, onToggle
}: AdminSidebarProps) {
  const roleMeta = ROLE_META[adminRole.role];
  const accessible = NAV_ITEMS.filter(item => item.roles.includes(adminRole.role));

  return (
    <>
      {!collapsed && (
        <div
          className="fixed inset-0 bg-black/40 z-20 lg:hidden"
          onClick={onToggle}
        />
      )}

      <aside className={`fixed top-0 left-0 h-full bg-[#0A1E35] flex flex-col z-30 transition-all duration-300 shadow-2xl ${
        collapsed ? '-translate-x-full lg:translate-x-0 lg:w-16' : 'translate-x-0 w-64'
      }`}>
        <div className="flex items-center justify-between p-4 border-b border-white/10 h-16 flex-shrink-0">
          {!collapsed && (
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-md overflow-hidden flex-shrink-0">
                <div className="w-full h-full grid grid-rows-3">
                  <div className="bg-[#FC3D32]" />
                  <div className="bg-white" />
                  <div className="bg-[#007F3B]" />
                </div>
              </div>
              <div className="min-w-0">
                <p className="text-white font-bold text-xs leading-tight truncate">Administration</p>
                <p className="text-slate-500 text-[10px] leading-tight truncate">Portail Officiel</p>
              </div>
            </div>
          )}
          <button
            onClick={onToggle}
            className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors flex-shrink-0"
          >
            {collapsed ? <Menu size={16} /> : <X size={16} />}
          </button>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {accessible.map(({ page, label, icon: Icon }) => {
            const active = currentPage === page;
            return (
              <button
                key={page}
                onClick={() => onNavigate(page)}
                title={collapsed ? label : undefined}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group ${
                  active
                    ? 'bg-[#007F3B] text-white shadow-lg shadow-[#007F3B]/30'
                    : 'text-slate-400 hover:text-white hover:bg-white/8'
                }`}
              >
                <Icon size={17} className="flex-shrink-0" />
                {!collapsed && (
                  <>
                    <span className="flex-1 text-left">{label}</span>
                    {active && <ChevronRight size={13} className="flex-shrink-0" />}
                  </>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-white/10 space-y-2 flex-shrink-0">
          {!collapsed && (
            <div className="bg-white/5 rounded-xl p-3 mb-2">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 bg-[#007F3B] rounded-lg flex items-center justify-center flex-shrink-0">
                  <Shield size={14} className="text-white" />
                </div>
                <div className="min-w-0">
                  <p className="text-white text-xs font-semibold truncate">{adminRole.full_name || 'Administrateur'}</p>
                  <span
                    className="text-[10px] font-bold px-1.5 py-0.5 rounded-full"
                    style={{ color: roleMeta.color, backgroundColor: roleMeta.bg }}
                  >
                    {roleMeta.label}
                  </span>
                </div>
              </div>
            </div>
          )}
          <button
            onClick={onExitAdmin}
            title={collapsed ? 'Vue citoyen' : undefined}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs text-slate-400 hover:text-white hover:bg-white/8 transition-colors"
          >
            <Users size={15} className="flex-shrink-0" />
            {!collapsed && <span>Vue citoyen</span>}
          </button>
          <button
            onClick={onSignOut}
            title={collapsed ? 'Déconnexion' : undefined}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors"
          >
            <LogOut size={15} className="flex-shrink-0" />
            {!collapsed && <span>Déconnexion</span>}
          </button>
        </div>
      </aside>
    </>
  );
}
