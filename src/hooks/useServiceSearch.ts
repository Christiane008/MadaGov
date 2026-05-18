import { useMemo } from 'react';
import { Service } from '../types';
import { Trie } from '../lib/algorithms/trie';
import { kmpSearch } from '../lib/algorithms/kmp';

export function useServiceSearch(services: Service[]) {
  const trie = useMemo(() => {
    const t = new Trie<string>();
    services.forEach(s => {
      if (s.title_fr) t.insert(s.title_fr.toLowerCase(), s.id);
      if (s.title) t.insert(s.title.toLowerCase(), s.id);
    });
    return t;
  }, [services]);

  function suggest(prefix: string): string[] {
    if (!prefix) return [];
    return trie.searchPrefix(prefix.toLowerCase());
  }

  function search(query: string): Service[] {
    const q = query.toLowerCase();
    if (!q) return services;
    // KMP-based search on title fields avoiding O(n*m) repeated includes checks
    return services.filter(service => {
      const haystack = `${service.title_fr} ${service.title} ${service.description_fr} ${service.description}`.toLowerCase();
      return kmpSearch(haystack, q) !== -1;
    });
  }

  return { suggest, search };
}
