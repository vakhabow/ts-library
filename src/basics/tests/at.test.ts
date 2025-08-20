import { expect, test } from 'vitest';
import { at } from '../functions/at';

test('shold create a function that return the array element at the specified index', () => {
    const getSecond = at(1);
    const value: string[] = ['a', 'b', 'c'];
    
    expect(typeof getSecond).toBe('function');
    expect(getSecond(value)).toBe('b');

    expect(getSecond([])).toBe(undefined);
});