
class Stack<T> {
  private items: T[] = [];

  public push(item: T): void {
    this.items.push(item);
  }

  public pop(): T | undefined {
    return this.items.pop();
  }

  public peek(): T | undefined {
    return this.items[this.items.length - 1];
  }

  public size(): number {
    return this.items.length;
  }

  public getItems(): T[] {
    return [...this.items];
  }
}

class HanoiTower<T> {
  private pegs: { [key: string]: Stack<T> };
  private pegNames: string[];


  constructor(peg1 = 'First', peg2 = 'Second', peg3 = 'Third') {
    this.pegNames = [peg1, peg2, peg3];
    this.pegs = {
      [peg1]: new Stack<T>(),
      [peg2]: new Stack<T>(),
      [peg3]: new Stack<T>()
    };
  }


  public addDisks(disks: T[]): void {
    const firstPeg = this.pegNames[0];
    this.pegs[firstPeg] = new Stack<T>();
    for (const disk of disks) {
      this.pegs[firstPeg].push(disk);
    }
  }

  public solve(): void {
    const firstPeg = this.pegNames[0];
    const totalDisks = this.pegs[firstPeg].size();
    
    if (totalDisks === 0) {
      console.log("Нет дисков для перемещения.");
      return;
    }


    this.movePegs(totalDisks, this.pegNames[0], this.pegNames[1], this.pegNames[2]);
  }

  private movePegs(n: number, from: string, to: string, auxiliary: string): void {
    if (n === 1) {
      const disk = this.pegs[from].pop();
      if (disk !== undefined) {
        this.pegs[to].push(disk);
        console.log(`Переместить диск ${disk} с ${from} на ${to}`);
      }
      return;
    }

    this.movePegs(n - 1, from, auxiliary, to);


    const disk = this.pegs[from].pop();
    if (disk !== undefined) {
      this.pegs[to].push(disk);
      console.log(`Переместить диск ${disk} с ${from} на ${to}`);
    }

    this.movePegs(n - 1, auxiliary, to, from);
  }
}