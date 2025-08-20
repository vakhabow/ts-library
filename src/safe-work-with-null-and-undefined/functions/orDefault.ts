export function orDefault <T>(defaultValue: T) {
    return <R>(value: R): NonNullable<R> | T => {
        return value != null ? value as NonNullable<R> : defaultValue;
    }
};

