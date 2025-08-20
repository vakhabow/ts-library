import { expect, test } from 'vitest';
import { pipe } from '../functions/pipe';

test('should accept the number value and pipe through the functions', () => {
    const add5 = (n: number) => n + 5;
    const multiplyBy2 = (n: number) => n * 2;
    const toString = (n: number) => `Result is: ${n}`;

    const result = pipe(
        10,
        add5,
        multiplyBy2,
        toString
    );

    expect(result).toBe('Result is: 30')
})

test('should accept value and pipe through the functions and return string', () => {
    const trim = (s: string) => s.trim();
    const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
    const exclaim = (s: string) => `${s}!`;

    const finalString = pipe("  hello world  ", trim, capitalize, exclaim);

    expect(finalString).toBe("Hello world!")
})