export function maybe<T, R>(fn: (val: T) => R): (value: T | null | undefined) => R | null {
    return (value) => {
        return value == null || typeof value === 'undefined' ? null : fn(value);
    }
}
