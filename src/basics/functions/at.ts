export function at(value: number) {
    return <T>(array: T[]) => {
        return array[value]
    }
}
