export type TrieNode<T = unknown> = {
  children: Map<string, TrieNode<T>>;
  isWord: boolean;
  value?: T;
};

export function createNode<T>(): TrieNode<T> {
  return { children: new Map(), isWord: false };
}

export class Trie<T = unknown> {
  private root: TrieNode<T>;

  constructor() {
    this.root = createNode();
  }

  insert(key: string, value?: T) {
    let node = this.root;
    for (const ch of key) {
      if (!node.children.has(ch)) {
        node.children.set(ch, createNode());
      }
      node = node.children.get(ch)!;
    }
    node.isWord = true;
    if (value !== undefined) node.value = value;
  }

  has(key: string) {
    let node = this.root;
    for (const ch of key) {
      node = node.children.get(ch)!;
      if (!node) return false;
    }
    return node.isWord;
  }

  searchPrefix(prefix: string): string[] {
    let node = this.root;
    for (const ch of prefix) {
      node = node.children.get(ch)!;
      if (!node) return [];
    }
    const results: string[] = [];
    const walk = (n: TrieNode<T>, path: string) => {
      if (n.isWord) results.push(path);
      for (const [c, child] of n.children.entries()) {
        walk(child, path + c);
      }
    };
    walk(node, prefix);
    return results;
  }
}
