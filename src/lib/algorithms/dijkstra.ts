import { MinHeap } from './minHeap';

export type Graph = Record<string, Array<{ to: string; weight: number }>>;

export function dijkstra(graph: Graph, start: string): Record<string, number> {
  const dist: Record<string, number> = {};
  const visited: Record<string, boolean> = {};

  for (const node of Object.keys(graph)) {
    dist[node] = Infinity;
    visited[node] = false;
  }

  dist[start] = 0;
  const pq = new MinHeap<string>();
  pq.push(0, start);

  while (pq.size() > 0) {
    const top = pq.pop();
    if (!top) break;
    const { key: d, value: u } = top;
    if (visited[u]) continue;
    visited[u] = true;

    for (const edge of graph[u] || []) {
      const alt = d + edge.weight;
      if (alt < (dist[edge.to] ?? Infinity)) {
        dist[edge.to] = alt;
        pq.push(alt, edge.to);
      }
    }
  }

  return dist;
}
