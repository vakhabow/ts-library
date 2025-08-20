import { expect, test } from 'vitest';
import { head } from '../functions/head';

test('head should return first elem of array', () => {
    const array = [10, 20, 30];

    expect(head(array)).toBe(10);
    expect(head([])).toBe(undefined);
});