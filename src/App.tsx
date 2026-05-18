import { useState } from 'react';
import { useAuth } from './hooks/useAuth';
import { useAdmin } from './hooks/useAdmin';
import { useServices } from './hooks/useServices';
import { useApplications } from './hooks/useApplications';
import { useNotifications } from './hooks/useNotifications';
import { PageLoader } from './components/ui/LoadingSpinner';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { LandingPage } from './pages/LandingPage';
import { AuthPage } from './pages/AuthPage';
import { DashboardPage } from './pages/DashboardPage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ApplicationsPage } from './pages/ApplicationsPage';
import { TrackingPage } from './pages/TrackingPage';
import { ProfilePage } from './pages/ProfilePage';
import { NotificationsPage } from './pages/NotificationsPage';
import { AdminLayout } from './pages/admin/AdminLayout';
import { Page, AuthMode, Service } from './types';

export default function App() {
  const { user, profile, loading, signIn, signUp, signOut, updateProfile } = useAuth();
  const { adminRole, isAdmin, loading: adminLoading } = useAdmin(user);
  const { services, loading: servicesLoading } = useServices();
  const { applications, loading: appsLoading, submitApplication } = useApplications(user);
  const { notifications, unreadCount, markRead, markAllRead } = useNotifications(user);

  const [page, setPage] = useState<Page>('landing');
  const [authMode, setAuthMode] = useState<AuthMode>('login');
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [showAdmin, setShowAdmin] = useState(false);

  if (loading || (user && adminLoading)) return <PageLoader />;

  function navigate(target: Page, data?: unknown) {
    if (target === 'service-detail' && data) {
      setSelectedService(data as Service);
    }
    setPage(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (!user) {
    if (page === 'auth') {
      return (
        <AuthPage
          mode={authMode}
          onModeChange={setAuthMode}
          onSignIn={signIn}
          onSignUp={signUp}
          onBack={() => setPage('landing')}
        />
      );
    }
    return (
      <LandingPage
        onGetStarted={(mode) => { setAuthMode(mode); setPage('auth'); }}
      />
    );
  }

  if (showAdmin && isAdmin && adminRole) {
    return (
      <AdminLayout
        adminRole={adminRole}
        onExitAdmin={() => setShowAdmin(false)}
        onSignOut={signOut}
      />
    );
  }

  const activePage: Page = (page === 'landing' || page === 'auth') ? 'dashboard' : page;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header
        currentPage={activePage}
        onNavigate={navigate}
        onSignOut={signOut}
        profile={profile}
        unreadCount={unreadCount}
        userEmail={user.email || ''}
        isAdmin={isAdmin}
        onOpenAdmin={() => setShowAdmin(true)}
      />

      <main className="flex-1">
        {activePage === 'dashboard' && (
          <DashboardPage
            profile={profile}
            applications={applications}
            services={services}
            unreadCount={unreadCount}
            onNavigate={navigate}
            userEmail={user.email || ''}
          />
        )}
        {activePage === 'services' && (
          <ServicesPage
            services={services}
            loading={servicesLoading}
            onNavigate={navigate}
          />
        )}
        {activePage === 'service-detail' && selectedService && (
          <ServiceDetailPage
            service={selectedService}
            onBack={() => navigate('services')}
            onNavigate={navigate}
            onSubmit={submitApplication}
          />
        )}
        {activePage === 'applications' && (
          <ApplicationsPage
            applications={applications}
            loading={appsLoading}
            onNavigate={navigate}
          />
        )}
        {activePage === 'tracking' && (
          <TrackingPage
            applications={applications}
            onNavigate={navigate}
          />
        )}
        {activePage === 'profile' && (
          <ProfilePage
            profile={profile}
            userEmail={user.email || ''}
            onUpdate={updateProfile}
          />
        )}
        {activePage === 'notifications' && (
          <NotificationsPage
            notifications={notifications}
            onMarkRead={markRead}
            onMarkAllRead={markAllRead}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}
