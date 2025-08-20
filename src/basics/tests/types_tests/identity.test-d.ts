import { assertType, expectTypeOf, test } from 'vitest';
import identity from '../../functions/identity';

test("identity's types work probably", () => {
    expectTypeOf(identity).toBeFunction();

    expectTypeOf(identity).parameter(0).toBeAny;

    const getter = identity(1);
    expectTypeOf(getter).toEqualTypeOf<number>();

    const val = identity(true);
    expectTypeOf(val).toEqualTypeOf<boolean>();

    const giveTheArr = identity([1, 2]);
    expectTypeOf(giveTheArr).toBeArray;

    //@ts-expect-error
    expectTypeOf(identity('2')).toEqualTypeOf<number>();

    //@ts-expect-error
    expectTypeOf(identity(['a', 'b'])).toEqualTypeOf<boolean>();
});