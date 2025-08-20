export function sortBy<T>(...comparators: Array<(val: T) => string | number>) {
    return (array: T[]): T[] => {
        const result = [...array];

        result.sort((a, b) => {
            for (const comparator of comparators) {
                const valueA = comparator(a);
                const valueB = comparator(b);

                if (valueA < valueB) return -1;
                if (valueA > valueB) return 1;
            }

            return 0;
        })

        return result;
    }
}
