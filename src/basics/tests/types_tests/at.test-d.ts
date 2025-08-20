import { assertType, expectTypeOf, test } from 'vitest';
import { at } from '../../functions/at';

test("at's types work properly", () => {
    expectTypeOf(at).toBeFunction();

    expectTypeOf(at).parameter(0).toBeNumber();

    const getter = at(0);
    expectTypeOf(getter).toBeFunction();

    const value = at(1)(['a', 'b', 'c']);
    expectTypeOf(value).toEqualTypeOf<string | undefined>();

    const getFromBooleanArray = at(0)<boolean>;
    const bool = getFromBooleanArray([true, false]);
    expectTypeOf(bool).toEqualTypeOf<boolean | undefined>();

    // ToDo nice to have
    //@ts-expect-error
    assertType(at(0)('not-anarray'));

    //@ts-expect-error
    assertType(at(0)<number>(['a', 'b']));
})