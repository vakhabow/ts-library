import { assertType, expectTypeOf, test } from "vitest";
import { pipe } from "../../functions/pipe";

test("pipe's types work probably", () => {
    expectTypeOf(pipe).toBeFunction();

    const fn1 = (x: number) => x.toString();
    const fn2 = (x: string) => x.length;
    const fn3 = (x: number) => x > 0;

    const single = pipe(1, fn1);
    expectTypeOf(single).toEqualTypeOf<string>();

    const double = pipe(2, fn1, fn2);
    expectTypeOf(double).toEqualTypeOf<number>();

    const triple = pipe('4', (x: string) => `${x.length}`, fn2, fn3);
    expectTypeOf(triple).toEqualTypeOf<boolean>();

    //@ts-expect-error
    assertType<boolean>(pipe('3', fn1));
});