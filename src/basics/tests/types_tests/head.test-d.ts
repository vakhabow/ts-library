import { assertType, expectTypeOf, test } from 'vitest';
import { head } from '../../functions/head';

test("head's types properly", () => {
    const booleanArr = [false, true, false];
    const numbersArr = [1, 2, 3]
    expectTypeOf(head).toBeFunction();

    expectTypeOf(head).parameter(0).toBeArray;  
    
    const data = head(numbersArr);
    expectTypeOf(data).toEqualTypeOf<number | undefined>();

    const getBooleanTypeFromArray = head<boolean>(booleanArr);
    expectTypeOf(getBooleanTypeFromArray).toEqualTypeOf<boolean | undefined>();

    //@ts-expect-error
    assertType(head('hello'))

    //@ts-expect-error
    assertType(head(3))
})