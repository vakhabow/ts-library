type FlowTransform<A, B> = (a: A) => B;

export function flow<A, B>(fn: FlowTransform<A, B>): (a: A) => B;
export function flow<A, B, C>(fn: FlowTransform<A, B>, fn2: FlowTransform<B, C>): (a: A) => C;
export function flow<A, B, C, D>(fn: FlowTransform<A, B>, fn2: FlowTransform<B, C>, fn3: FlowTransform<C, D>): (a: A) => D;
export function flow<A, B, C, D, E>(fn: FlowTransform<A, B>, fn2: FlowTransform<B, C>, fn3: FlowTransform<C, D>, fn4: FlowTransform<D, E>): (a: A) => E;
export function flow<A, B, C, D, E, F>(fn: FlowTransform<A, B>, fn2: FlowTransform<B, C>, fn3: FlowTransform<C, D>, fn4: FlowTransform<D, E>, fn5: FlowTransform<E, F>): (a: A) => F;
export function flow<A, B, C, D, E, F, G>(fn:FlowTransform<A, B>, fn2: FlowTransform<B, C>, fn3: FlowTransform<C, D>, fn4: FlowTransform<D, E>, fn5: FlowTransform<E, F>, fn6: FlowTransform<F, G>): (a: A) => G;
export function flow<A, B, C, D, E, F, G, H>(fn: FlowTransform<A, B>, fn2: FlowTransform<B, C>, fn3: FlowTransform<C, D>, fn4: FlowTransform<D, E>, fn5: FlowTransform<E, F>, fn6: FlowTransform<F, G>, fn7: FlowTransform<G, H>): (a: A) => H;
export function flow<A, B, C, D, E, F, G, H, I>(fn: FlowTransform<A, B>, fn2: FlowTransform<B, C>, fn3: FlowTransform<C, D>, fn4: FlowTransform<D, E>, fn5: FlowTransform<E, F>, fn6: FlowTransform<F, G>, fn7: FlowTransform<G, H>, fn8: FlowTransform<H, I>): (a: A) => I;

export function flow(...fns: Array<FlowTransform<unknown, unknown>>): (value: unknown) => unknown {
    return (value) => {
        let current = value;
        for (const fn of fns) {
            current = fn(current);
        }
        return current;
    }
}
