import { expect, test } from 'vitest';
import { tap } from '../functions/tap';
import { pipe } from '../../composition/functions/pipe';

test('shold return a function, perform it and return original value', () => {
    const logAndContinue = tap<number>((value) => console.log(`Current value is: ${value}`));

    const result = pipe(
        10,
        (n: number) => n * 2, // 20
        logAndContinue,
        (n: number) => n + 5,  // 25
    );

    expect(result).toBe(25);
})

