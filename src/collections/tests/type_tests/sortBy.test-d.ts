import { assertType, expectTypeOf, test } from "vitest";
import { sortBy } from "../../functions/sortBy";
import { prop } from "../../../higher-order-functions/functions/prop";

type SortByType = {name: string, age: number};

test("sortBy's test work probably", () => {
    expectTypeOf(sortBy).toBeFunction();

    expectTypeOf(sortBy).parameter(0).toBeFunction();

    const users = [
        { name: 'Fred', age: 48 },
        { name: 'Barney', age: 34 },
        { name: 'Fred', age: 40 },
        { name: 'Barney', age: 36 },
    ];

    const sortByAge: (array: SortByType[]) => SortByType[] = sortBy(prop('age'));

    expectTypeOf(sortByAge).toEqualTypeOf<(array: SortByType[]) => SortByType[]>();

    expectTypeOf(sortByAge(users)).toEqualTypeOf<SortByType[]>();

    //@ts-expect-error
    assertType<SortByType>(sortByAge(users));

    //@ts-expect-error
    assertType<SortByType[]>(sortByAge);
});