import { describe, expect, it } from 'vitest';
import { Trie } from '../trie';
import { kmpSearch } from '../kmp';
import { FenwickTree } from '../fenwick';
import { dijkstra } from '../dijkstra';

describe('algorithms', () => {
  it('Trie supports insert and prefix search', () => {
    const trie = new Trie();
    trie.insert('service');
    trie.insert('servir');
    trie.insert('seat');

    expect(trie.has('service')).toBe(true);
    expect(trie.has('servir')).toBe(true);
    expect(trie.has('se')).toBe(false);
    expect(trie.searchPrefix('ser')).toEqual(expect.arrayContaining(['service', 'servir']));
    expect(trie.searchPrefix('sea')).toEqual(['seat']);
  });

  it('KMP finds substring positions and handles edge cases', () => {
    expect(kmpSearch('abcabcabc', 'abc')).toBe(0);
    expect(kmpSearch('abcabcabc', 'cab')).toBe(2);
    expect(kmpSearch('abc', '')).toBe(0);
    expect(kmpSearch('abc', 'd')).toBe(-1);
  });

  it('Fenwick tree supports updates and range queries', () => {
    const fenw = new FenwickTree(5);
    fenw.update(0, 1);
    fenw.update(1, 2);
    fenw.update(2, 3);
    expect(fenw.query(2)).toBe(6);
    expect(fenw.rangeQuery(1, 2)).toBe(5);
  });

  it('Dijkstra computes shortest paths on simple graph', () => {
    const graph = {
      A: [{ to: 'B', weight: 1 }, { to: 'C', weight: 4 }],
      B: [{ to: 'C', weight: 2 }, { to: 'D', weight: 5 }],
      C: [{ to: 'D', weight: 1 }],
      D: [],
    };
    const dist = dijkstra(graph, 'A');
    expect(dist.A).toBe(0);
    expect(dist.B).toBe(1);
    expect(dist.C).toBe(3);
    expect(dist.D).toBe(4);
  });
});
