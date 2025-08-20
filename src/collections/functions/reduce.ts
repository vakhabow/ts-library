type ReduceFn<A, B> = (acc: A, elem: B, index: number, array: readonly B[]) => A;

export function reduce<T, R>(fn: ReduceFn<T, R>, acc: T): (array: readonly R[]) => T {
  return (array: readonly R[]) => {
    let current = acc;
    for (let i = 0; i < array.length; i++) {
      const elem = array[i] as R;
      current = fn(current, elem, i, array);
    }

    return current;
  };
}