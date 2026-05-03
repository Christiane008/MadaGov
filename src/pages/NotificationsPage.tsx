import React from 'react';
import { Bell, CheckCircle, AlertCircle, Info, AlertTriangle, Check, CheckCheck } from 'lucide-react';
import { Notification } from '../types';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';

interface NotificationsPageProps {
  notifications: Notification[];
  loading?: boolean;
  onMarkRead: (id: string) => void;
  onMarkAllRead: () => void;
}

const TYPE_META: Record<Notification['type'], { icon: typeof Bell; color: string; bg: string; border: string }> = {
  info: { icon: Info, color: '#1D4ED8', bg: '#EFF6FF', border: '#BFDBFE' },
  success: { icon: CheckCircle, color: '#047857', bg: '#ECFDF5', border: '#A7F3D0' },
  warning: { icon: AlertTriangle, color: '#B45309', bg: '#FFFBEB', border: '#FDE68A' },
  error: { icon: AlertCircle, color: '#DC2626', bg: '#FEF2F2', border: '#FECACA' },
};

function formatDate(dateString: string) {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return 'À l\'instant';
  if (diffMins < 60) return `Il y a ${diffMins} min`;
  if (diffHours < 24) return `Il y a ${diffHours}h`;
  if (diffDays < 7) return `Il y a ${diffDays}j`;
  return date.toLocaleDateString('fr-FR');
}

export function NotificationsPage({ notifications, loading, onMarkRead, onMarkAllRead }: NotificationsPageProps) {
  const unread = notifications.filter(n => !n.is_read).length;

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-black text-slate-800 mb-1 flex items-center gap-3">
            Notifications
            {unread > 0 && (
              <span className="text-sm font-bold bg-[#FC3D32] text-white px-2.5 py-0.5 rounded-full">
                {unread}
              </span>
            )}
          </h1>
          <p className="text-slate-500">Toutes vos mises à jour de demandes et annonces.</p>
        </div>
        {unread > 0 && (
          <button
            onClick={onMarkAllRead}
            className="flex items-center gap-2 text-sm font-semibold text-[#007F3B] hover:text-[#005A2B] transition-colors"
          >
            <CheckCheck size={15} />
            Tout marquer comme lu
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <div className="bg-white border border-slate-100 rounded-2xl py-20 text-center">
          <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Bell size={24} className="text-slate-300" />
          </div>
          <p className="text-slate-500 font-medium">Aucune notification</p>
          <p className="text-slate-400 text-sm mt-1">Vous serez notifié des mises à jour de vos demandes.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map(notification => {
            const meta = TYPE_META[notification.type] || TYPE_META.info;
            const Icon = meta.icon;
            return (
              <div
                key={notification.id}
                className={`bg-white border rounded-2xl p-5 transition-all duration-200 cursor-pointer hover:shadow-md ${
                  !notification.is_read ? 'border-[#007F3B]/30 shadow-sm' : 'border-slate-100'
                }`}
                onClick={() => !notification.is_read && onMarkRead(notification.id)}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: meta.bg, border: `1.5px solid ${meta.border}` }}
                  >
                    <Icon size={18} style={{ color: meta.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3">
                      <p className={`text-sm font-bold ${notification.is_read ? 'text-slate-600' : 'text-slate-800'}`}>
                        {notification.title}
                      </p>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        {!notification.is_read && (
                          <div className="w-2 h-2 rounded-full bg-[#007F3B] flex-shrink-0" />
                        )}
                        <span className="text-xs text-slate-400 whitespace-nowrap">
                          {formatDate(notification.created_at)}
                        </span>
                      </div>
                    </div>
                    <p className="text-sm text-slate-500 mt-1 leading-relaxed">{notification.message}</p>
                  </div>
                </div>
                {!notification.is_read && (
                  <div className="mt-3 flex justify-end">
                    <span className="text-xs text-[#007F3B] font-medium flex items-center gap-1">
                      <Check size={11} />
                      Marquer comme lu
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
