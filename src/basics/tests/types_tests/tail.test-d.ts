import { assertType, expectTypeOf, test } from 'vitest';
import { tail } from '../../functions/tail';

test("tail's test wowks probably", () => {
    const booleanArr = [false, true, false];
    const numbersArr = [1, 2, 3]

    expectTypeOf(tail).toBeFunction();

    expectTypeOf(tail).parameter(0).toBeArray;

    expectTypeOf(tail(booleanArr)).toEqualTypeOf<boolean | undefined>();
    expectTypeOf(tail(numbersArr)).toEqualTypeOf<number | undefined>();

    //@ts-expect-error
    assertType(tail(2));

    //@ts-expect-error
    assertType(tail(false));
});
