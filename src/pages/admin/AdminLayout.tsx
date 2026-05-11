import React, { useState } from 'react';
import { Bell, Menu } from 'lucide-react';
import { AdminSidebar } from '../../components/layout/AdminSidebar';
import { AdminDashboard } from './AdminDashboard';
import { AdminApplications } from './AdminApplications';
import { AdminApplicationDetail } from './AdminApplicationDetail';
import { AdminCitizens } from './AdminCitizens';
import { AdminServices } from './AdminServices';
import { AdminReports } from './AdminReports';
import {
  AdminPage, AdminRole, AdminApplication
} from '../../types';
import {
  useAdminApplications, useAdminCitizens, useAdminServices
} from '../../hooks/useAdmin';

interface AdminLayoutProps {
  adminRole: AdminRole;
  onExitAdmin: () => void;
  onSignOut: () => void;
}

export function AdminLayout({ adminRole, onExitAdmin, onSignOut }: AdminLayoutProps) {
  const [page, setPage] = useState<AdminPage>('admin-dashboard');
  const [selectedApp, setSelectedApp] = useState<AdminApplication | null>(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const { applications, loading: appsLoading, reload: reloadApps, updateStatus } = useAdminApplications();
  const { citizens, loading: citizensLoading, toggleVerified } = useAdminCitizens();
  const { services, loading: servicesLoading, toggleActive, updateService } = useAdminServices();

  function navigate(target: AdminPage, data?: unknown) {
    if (target === 'admin-application-detail' && data) {
      setSelectedApp(data as AdminApplication);
    }
    setPage(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const pendingCount = applications.filter(a => a.status === 'pending').length;

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <AdminSidebar
        currentPage={page}
        onNavigate={navigate}
        onExitAdmin={onExitAdmin}
        onSignOut={onSignOut}
        adminRole={adminRole}
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(prev => !prev)}
      />

      <div className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${
        sidebarCollapsed ? 'lg:ml-16' : 'lg:ml-64'
      }`}>
        <header className="sticky top-0 z-10 bg-white border-b border-slate-100 h-16 flex items-center justify-between px-6 shadow-sm">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarCollapsed(prev => !prev)}
              className="lg:hidden w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
            >
              <Menu size={18} />
            </button>
            <div>
              <p className="text-sm font-bold text-slate-800">
                {page === 'admin-dashboard' && 'Tableau de bord'}
                {page === 'admin-applications' && 'Demandes citoyennes'}
                {page === 'admin-application-detail' && 'Détail de la demande'}
                {page === 'admin-citizens' && 'Gestion des citoyens'}
                {page === 'admin-services' && 'Gestion des services'}
                {page === 'admin-reports' && 'Rapports & Statistiques'}
              </p>
              <p className="text-xs text-slate-400">Portail Administrateur — Madagascar Numérique 2035</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('admin-applications')}
              className="relative w-9 h-9 flex items-center justify-center rounded-xl hover:bg-slate-100 transition-colors"
            >
              <Bell size={17} className="text-slate-500" />
              {pendingCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#FC3D32] text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                  {pendingCount > 9 ? '9+' : pendingCount}
                </span>
              )}
            </button>

            <div className="flex items-center gap-2 pl-3 border-l border-slate-100">
              <div className="w-8 h-8 bg-[#007F3B] rounded-full flex items-center justify-center text-white text-xs font-bold">
                {(adminRole.full_name || 'A')[0].toUpperCase()}
              </div>
              <div className="hidden sm:block">
                <p className="text-xs font-semibold text-slate-700">{adminRole.full_name || 'Administrateur'}</p>
                <p className="text-[10px] text-slate-400">{adminRole.department}</p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-auto">
          {page === 'admin-dashboard' && (
            <AdminDashboard
              applications={applications}
              adminRole={adminRole}
              onNavigate={navigate}
              loading={appsLoading}
              onReload={reloadApps}
            />
          )}
          {page === 'admin-applications' && (
            <AdminApplications
              applications={applications}
              loading={appsLoading}
              onNavigate={navigate}
            />
          )}
          {page === 'admin-application-detail' && selectedApp && (
            <AdminApplicationDetail
              application={selectedApp}
              adminRole={adminRole}
              onNavigate={navigate}
              onUpdateStatus={updateStatus}
            />
          )}
          {page === 'admin-citizens' && (
            <AdminCitizens
              citizens={citizens}
              loading={citizensLoading}
              onToggleVerified={toggleVerified}
            />
          )}
          {page === 'admin-services' && (
            <AdminServices
              services={services}
              loading={servicesLoading}
              onToggleActive={toggleActive}
              onUpdateService={updateService}
            />
          )}
          {page === 'admin-reports' && (
            <AdminReports applications={applications} />
          )}
        </main>
      </div>
    </div>
  );
}
