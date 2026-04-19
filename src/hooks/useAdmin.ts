import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { AdminRole, AdminApplication, Profile, Service } from '../types';
import { User } from '@supabase/supabase-js';

export function useAdmin(user: User | null) {
  const [adminRole, setAdminRole] = useState<AdminRole | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { setLoading(false); return; }
    supabase
      .from('admin_roles')
      .select('*')
      .eq('user_id', user.id)
      .maybeSingle()
      .then(({ data }) => {
        setAdminRole(data);
        setLoading(false);
      });
  }, [user]);

  return { adminRole, isAdmin: !!adminRole, loading };
}

export function useAdminApplications() {
  const [applications, setApplications] = useState<AdminApplication[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    const { data } = await supabase
      .from('applications')
      .select('*, service:services(*), profile:profiles(*)')
      .order('submitted_at', { ascending: false });
    setApplications(data || []);
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  async function updateStatus(
    id: string,
    status: string,
    adminNotes: string,
    userId: string,
    serviceTitle: string,
    refNumber: string
  ) {
    const { error } = await supabase
      .from('applications')
      .update({ status, admin_notes: adminNotes, updated_at: new Date().toISOString() })
      .eq('id', id);

    if (!error) {
      const notifMap: Record<string, { title: string; message: string; type: string }> = {
        under_review: {
          title: "Dossier en cours d'examen",
          message: `Votre demande ${refNumber} (${serviceTitle}) est maintenant en cours d'examen par nos agents.`,
          type: 'info',
        },
        approved: {
          title: 'Demande approuvée',
          message: `Bonne nouvelle ! Votre demande ${refNumber} (${serviceTitle}) a été approuvée. Le traitement final est en cours.`,
          type: 'success',
        },
        completed: {
          title: 'Demande complétée',
          message: `Votre demande ${refNumber} (${serviceTitle}) est complètement traitée. Votre document est disponible.`,
          type: 'success',
        },
        rejected: {
          title: 'Demande rejetée',
          message: `Votre demande ${refNumber} (${serviceTitle}) a été rejetée.${adminNotes ? ' Motif : ' + adminNotes : ' Veuillez contacter notre support pour plus d\'informations.'}`,
          type: 'error',
        },
      };

      const notif = notifMap[status];
      if (notif) {
        await supabase.from('notifications').insert({
          user_id: userId,
          title: notif.title,
          message: notif.message,
          type: notif.type,
        });
      }
      await load();
    }
    return { error };
  }

  return { applications, loading, reload: load, updateStatus };
}

export function useAdminCitizens() {
  const [citizens, setCitizens] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false });
    setCitizens(data || []);
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  async function toggleVerified(id: string, value: boolean) {
    await supabase.from('profiles').update({ is_verified: value }).eq('id', id);
    setCitizens(prev => prev.map(c => c.id === id ? { ...c, is_verified: value } : c));
  }

  return { citizens, loading, reload: load, toggleVerified };
}

export function useAdminServices() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    const { data } = await supabase
      .from('services')
      .select('*')
      .order('category, title_fr');
    setServices(data || []);
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  async function toggleActive(id: string, value: boolean) {
    await supabase.from('services').update({ is_active: value }).eq('id', id);
    setServices(prev => prev.map(s => s.id === id ? { ...s, is_active: value } : s));
  }

  async function updateService(id: string, updates: { processing_days?: number; fee?: number }) {
    const { error } = await supabase.from('services').update(updates).eq('id', id);
    if (!error) {
      setServices(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s));
    }
    return { error };
  }

  return { services, loading, reload: load, toggleActive, updateService };
}
