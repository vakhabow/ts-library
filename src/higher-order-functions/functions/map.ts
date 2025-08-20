export function map <T, U>(fn: (item: T) => U) {
    return (array: readonly T[]): U[] => {
       return array.map(fn)
    }
}
