export function groupBy <T>(fn: (el: T) => string | number): (array: T[]) => Record<string, T[]> {
    return (array: T[]) => {
        const resultObj: Record<string, T[]> = {};

        for (const el of array) {
            const key = fn(el);

            if (!resultObj[key]) {
                resultObj[key] = [el];
            } else {
                resultObj[key].push(el);
            }
        }

        return resultObj;
    }
}

const numbers = [1.3, 2.1, 2.4, 3.5, 1.2];
const groupByFloor = groupBy(Math.floor);
const numbersByFloor = groupByFloor(numbers);