import { expect, test } from 'vitest';
import { tail } from '../functions/tail';

test('should return the last elem of array', () => {
    const value: number[] = [10, 20, 30];

    expect(tail(value)).toBe(30);
    expect(tail([])).toBe(undefined);
})