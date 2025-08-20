export function ensureDefined<T>(value: T): NonNullable<T> {
    if (typeof value === 'undefined' || value === null) {
        throw new Error('Значение не определено');
    }

    return value;
}