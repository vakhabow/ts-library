import { reduce } from "../../collections/functions/reduce";

interface Filter {
    <T,R extends T>(predicate: ((value: T, idx: number, items: readonly T[]) => value is R)): (items: readonly T[]) => R[]
    <T>(test: (value: T, idx: number, items: readonly T[]) => boolean): (items: readonly T[])=> T[]
}

export const filter: Filter = (test: (value: any, idx: number, items: readonly any[]) => boolean) => reduce<any, any[]>((acc, val, idx, arr) => {
    if (test(val, idx, arr)) acc.push(val)
    return acc;
}, [])
