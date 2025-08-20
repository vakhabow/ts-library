import { assertType, expectTypeOf, test } from "vitest";
import { filter } from "../../functions/filter";

test("filter's tests work probably", () => {
    expectTypeOf(filter).toBeFunction();

    expectTypeOf(filter).parameter(0).toBeFunction();

    const filteredFn = filter((x: number) => x > 2);

    expectTypeOf(filter((x: number) => x > 2)).toEqualTypeOf<(array: readonly number[]) => number[]>();

    expectTypeOf(filteredFn([2, 3, 4])).toEqualTypeOf<number[]>();

    //@ts-expect-error
    assertType<number[]>(filteredFn);

    //@ts-expect-error
    assertType(filteredFn<(array: number[]) => number[]>([2, 3, 4]));
})