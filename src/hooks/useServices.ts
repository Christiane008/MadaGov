import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Service } from '../types';

export function useServices() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from('services')
      .select('*')
      .eq('is_active', true)
      .order('category')
      .then(({ data }) => {
        setServices((data || []).map(s => ({
          ...s,
          requirements: Array.isArray(s.requirements) ? s.requirements : [],
        })));
        setLoading(false);
      });
  }, []);

  return { services, loading };
}
