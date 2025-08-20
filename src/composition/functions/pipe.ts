import { flow } from "./flow";

type Transform<A, B> = (value: A) => B;

export function pipe<A, B>(value: A, fn: Transform<A, B>): B;
export function pipe<A, B, C>(value: A, fn: Transform<A, B>, fn2: Transform<B, C>): C;
export function pipe<A, B, C, D>(value: A, fn: Transform<A, B>, fn2: Transform<B, C>, fn3: Transform<C, D>): D;

export function pipe(value: any, ...fns: Array<Transform<any, any>>): any {
  // @ts-expect-error We know better
  return flow(...fns)(value);
}
