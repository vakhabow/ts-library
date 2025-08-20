type MapFn<T, R> = (el: T, index?: number, arr?: T[]) => R;

export function map<T, R>(fn: MapFn<T, R>) {
    return (array: T[]): R[] => array.reduce((acc: R[], el: T) => {
        acc.push(fn(el));

        return acc;
    }, []);
}