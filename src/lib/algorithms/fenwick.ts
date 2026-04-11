export class FenwickTree {
  private tree: number[];

  constructor(size: number) {
    this.tree = new Array(size + 1).fill(0);
  }

  update(index: number, delta: number) {
    // index is 0-based externally, internal is 1-based
    let i = index + 1;
    while (i < this.tree.length) {
      this.tree[i] += delta;
      i += i & -i;
    }
  }

  query(index: number): number {
    let sum = 0;
    let i = index + 1;
    while (i > 0) {
      sum += this.tree[i];
      i -= i & -i;
    }
    return sum;
  }

  rangeQuery(left: number, right: number): number {
    if (right < left) return 0;
    return this.query(right) - (left === 0 ? 0 : this.query(left - 1));
  }
}
