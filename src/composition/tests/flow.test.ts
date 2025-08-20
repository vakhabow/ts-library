import { expect, test } from 'vitest';
import { flow } from '../functions/flow';

test('should accept number functions and return the value as result of functions', () => {
    const add5 = (n: number) => n + 5;
    const multiplyBy2 = (n: number) => n * 2;
    const toString = (n: number) => `Result is: ${n}`;

    const processNumber = flow(add5, multiplyBy2, toString);

    const result1 = processNumber(10);
    expect(result1).toBe("Result is: 30");

    const result2 = processNumber(20);
    expect(result2).toBe("Result is: 50");
});

test('should accept string functions and return the value as result of functions', () => {
    const trim = (s: string) => s.trim();
    const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
    const exclaim = (s: string) => `${s}!`;

    const prettify = flow(trim, capitalize, exclaim);

    const finalString = prettify("  hello world  ");

    expect(finalString).toBe("Hello world!");
});

