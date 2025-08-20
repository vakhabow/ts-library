import { assertType, expectTypeOf, test } from "vitest";
import { uniqBy } from "../../functions/unuqBy";

type UniqByType = { id: number, name: string };

test("uniqBy's test work probably", () => {
    expectTypeOf(uniqBy).toBeFunction()

    expectTypeOf(uniqBy).parameter(0).toBeFunction();

    const products = [
        { id: 1, name: 'Apple' },
        { id: 2, name: 'Banana' },
        { id: 1, name: 'Apple' },
        { id: 3, name: 'Orange' },
    ];

    const uniqueById = uniqBy((obj: UniqByType) => obj.id);


    expectTypeOf(uniqueById).toEqualTypeOf<(array: UniqByType[]) => UniqByType[]>();

    expectTypeOf(uniqueById(products)).toEqualTypeOf<UniqByType[]>();

    //@ts-expect-error
    assertType<UniqByType[]>(uniqueById);

    //@ts-expect-error
    assertType<(array: UniqByType[]) => UniqByType[]>(uniqueById(products));
});