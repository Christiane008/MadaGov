import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { Application } from '../types';
import { User } from '@supabase/supabase-js';

export function useApplications(user: User | null) {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    if (!user) { setLoading(false); return; }
    const { data } = await supabase
      .from('applications')
      .select('*, service:services(*)')
      .eq('user_id', user.id)
      .order('submitted_at', { ascending: false });
    setApplications(data || []);
    setLoading(false);
  }, [user]);

  useEffect(() => { load(); }, [load]);

  async function submitApplication(serviceId: string, formData: Record<string, unknown>) {
    if (!user) return { error: new Error('Not authenticated') };
    const ref = 'MDG-' + new Date().getFullYear() + '-' + Math.random().toString(36).substring(2, 10).toUpperCase();
    const { error } = await supabase.from('applications').insert({
      service_id: serviceId,
      user_id: user.id,
      reference_number: ref,
      form_data: formData,
      status: 'pending',
    });
    if (!error) {
      await supabase.from('notifications').insert({
        user_id: user.id,
        title: 'Demande soumise',
        message: `Votre demande ${ref} a bien ete soumise et est en cours de traitement.`,
        type: 'success',
      });
      await load();
    }
    return { error, ref };
  }

  return { applications, loading, submitApplication, reload: load };
}
