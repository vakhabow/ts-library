import { assertType, expectTypeOf, test } from 'vitest';
import { negate } from '../../functions/negate';

test("negates's types work probably", () => {
    expectTypeOf(negate).toBeFunction();

    expectTypeOf(negate).parameter(0).toEqualTypeOf<unknown>;

    expectTypeOf(negate(1)).toEqualTypeOf<boolean>();
    expectTypeOf(negate([])).toEqualTypeOf<boolean>();
    expectTypeOf(negate(null)).toEqualTypeOf<boolean>();

    //@ts-expect-error
    assertType(expectTypeOf(negate(undefined)).toEqualTypeOf<null>());
})