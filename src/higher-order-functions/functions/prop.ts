export function prop<K extends keyof any>(key: K): <T extends {[k in K]: any}>(obj: T) => T[K] {
    return (obj) => obj[key]
}

