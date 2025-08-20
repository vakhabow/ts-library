type FilterFn<T> = (el: T, index?: number, array?: T[]) => boolean;

export function filter<T>(fn: FilterFn<T>): (array: T[]) => T[] {
    return (array: T[]): T[] => {
        return array.reduce((acc, el, index, array) => {
            if (fn(el, index, array)) acc.push(el);
            
            return acc;
        }, [] as T[]);
    };
}