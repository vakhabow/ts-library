import { prop } from "../../higher-order-functions/functions/prop";

export function uniqBy<T>(fn: (val: T) => string | number): (array: T[]) => T[] {
    return (array) => {
        const resultArr: T[] = [];
        const obj: Record<string | number, boolean> = {};

        for (let i = 0; i < array.length; i++) {
            const key = fn(array[i] as T);

            if (!(key in obj)) {
                resultArr.push(array[i] as T);
                obj[key] = true;
            }
        }

        return resultArr;
    }
}

const products = [
  { id: 1, name: 'Apple' },
  { id: 2, name: 'Banana' },
  { id: 1, name: 'Apple' }, // дубликат
  { id: 3, name: 'Orange' },
];
const uniqueById = uniqBy(prop('id'));
const uniqueProducts = uniqueById(products);

console.log(uniqueProducts);