import { assertType, expectTypeOf, test } from "vitest";
import { filter } from "../../functions/filter";

test("filter's test work probably", () => {
    expectTypeOf(filter).toBeFunction();

    expectTypeOf(filter).parameter(0).toBeFunction();

    const fnNumber = (x: number) => x % 2 === 0;
    const fnString = (x: string) => x.length > 2;

    expectTypeOf(filter(fnNumber)).toEqualTypeOf<(array: number[]) => number[]>();
    expectTypeOf(filter(fnString)).toEqualTypeOf<(array: string[]) => string[]>();

    //@ts-expect-error
    assertType(filter(2))

    //@ts-expect-error
    assertType<number>(filter(fnNumber)([1, 2, 3]))
});