export class MinHeap<T> {
  private items: Array<{ key: number; value: T }> = [];

  constructor(initial: Array<{ key: number; value: T }> = []) {
    this.items = [...initial];
    this.heapify();
  }

  private swap(i: number, j: number) {
    [this.items[i], this.items[j]] = [this.items[j], this.items[i]];
  }

  private parent(i: number) {
    return Math.floor((i - 1) / 2);
  }

  private left(i: number) {
    return 2 * i + 1;
  }

  private right(i: number) {
    return 2 * i + 2;
  }

  private heapify() {
    for (let i = Math.floor(this.items.length / 2) - 1; i >= 0; i--) {
      this.siftDown(i);
    }
  }

  private siftDown(i: number) {
    let smallest = i;
    const l = this.left(i);
    const r = this.right(i);
    if (l < this.items.length && this.items[l].key < this.items[smallest].key) {
      smallest = l;
    }
    if (r < this.items.length && this.items[r].key < this.items[smallest].key) {
      smallest = r;
    }
    if (smallest !== i) {
      this.swap(i, smallest);
      this.siftDown(smallest);
    }
  }

  private siftUp(i: number) {
    while (i > 0 && this.items[this.parent(i)].key > this.items[i].key) {
      this.swap(i, this.parent(i));
      i = this.parent(i);
    }
  }

  push(key: number, value: T) {
    this.items.push({ key, value });
    this.siftUp(this.items.length - 1);
  }

  pop(): { key: number; value: T } | undefined {
    if (this.items.length === 0) return undefined;
    const top = this.items[0];
    const last = this.items.pop()!;
    if (this.items.length > 0) {
      this.items[0] = last;
      this.siftDown(0);
    }
    return top;
  }

  peek(): { key: number; value: T } | undefined {
    return this.items[0];
  }

  size(): number {
    return this.items.length;
  }
}
