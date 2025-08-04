declare global {
  interface Array<T> {
    selectMany(fn: (data: any) => any[]): Array<T>;
  }
}

if (!Array.prototype.selectMany)
  Array.prototype.selectMany = function (fn: (data: any) => any[]) {
    return this.map(fn).reduce(function (x, y) { return x.concat(y); }, []);
  };


export { }
