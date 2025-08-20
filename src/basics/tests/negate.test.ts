import { test, expect } from 'vitest';
import { negate } from '../functions/negate';

test('negate should return logic negation of the passed value', () => {
    const truthyValue = 'hello';
    const falsyValue = false;
    const emptyString = '';

    expect(negate(true)).toBe(false);
    expect(negate(truthyValue)).toBe(false);
    expect(negate(falsyValue)).toBe(true);
    expect(negate(emptyString)).toBe(true);
})