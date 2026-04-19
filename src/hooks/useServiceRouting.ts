import { useMemo } from 'react';
import { Service } from '../types';
import { dijkstra } from '../lib/algorithms/dijkstra';

export function useServiceRouting(services: Service[], userLocation?: string) {
  const optimalService = useMemo(() => {
    if (!userLocation || services.length === 0) return null;

    const graph: Record<string, Array<{ to: string; weight: number }>> = {};
    services.forEach(s => {
      graph[s.id] = services
        .filter(other => other.id !== s.id)
        .map(other => ({ to: other.id, weight: Math.abs(s.processing_days - other.processing_days) + 1 }));
    });

    const distances = dijkstra(graph, services[0].id);
    const closest = Object.entries(distances).reduce((a, b) => distances[a[0]] < distances[b[0]] ? a : b);

    return services.find(s => s.id === closest[0]) || null;
  }, [services, userLocation]);

  return { optimalService };
}