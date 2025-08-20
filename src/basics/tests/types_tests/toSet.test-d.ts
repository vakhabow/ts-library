import { assertType, expectTypeOf, test } from 'vitest';
import { toSet } from '../../functions/toSet';

test("toSet's type work probably", () => {
    const arr = [1, 2, 1, 3, 2, 5, 4, 3, 6];

    expectTypeOf(toSet).toBeFunction();

    expectTypeOf(toSet).parameter(0).toBeArray();

    expectTypeOf(toSet(arr)).toEqualTypeOf<Set<number>>();

    //@ts-expect-error
    assertType<Set<number>>(toSet(['a, b']));
});