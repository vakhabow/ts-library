import { assertType, expectTypeOf, test } from "vitest";
import { flow } from "../../functions/flow";

test("flow's types work probably", () => {
    expectTypeOf(flow).toBeFunction();

    const fn1 = (x: number) => x.toString();
    const fn2 = (x: string) => x.length;
    const fn3 = (x: number) => x > 0;

    const single = flow(fn1);
    expectTypeOf(single).toEqualTypeOf<(x: number) => string>();

    const double = flow(fn1, fn2);
    expectTypeOf(double).toEqualTypeOf<(x: number) => number>();

    const triple = flow(fn1, fn2, fn3);
    expectTypeOf(triple).toEqualTypeOf<(x: number) => boolean>();

    //@ts-expect-error
    assertType<boolean>(double(3))
});