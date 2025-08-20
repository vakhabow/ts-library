export function tail <T>(array: ReadonlyArray<T>): T | undefined {
    return array[array.length - 1];
}