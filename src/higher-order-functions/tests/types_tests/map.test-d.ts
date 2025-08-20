import { assertType, expectTypeOf, test } from "vitest";
import { map } from "../../functions/map";

test("map's test work probably", () => {
  expectTypeOf(map).toBeFunction();

  expectTypeOf(map).parameter(0).toBeFunction();

  const mapped = map((x: number) => x * 2);

  expectTypeOf(mapped).toEqualTypeOf<
    (array: readonly number[]) => Array<number>
  >();

  expectTypeOf(mapped([1, 2, 3])).toEqualTypeOf<Array<number>>();

  //@ts-expect-error
  assertType<Array<number>>(mapped);

  //@ts-expect-error
  assertType<(array: number[]) => Array<number>>(mapped([1, 2, 3]));
});
