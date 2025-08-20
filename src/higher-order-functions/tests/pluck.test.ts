import { expect, expectTypeOf, test } from 'vitest';
import { pluck } from '../functions/pluck';

test('should extract value from the same object in array', () => {
    const users = [
        { id: 1, name: 'Alice' },
        { id: 2, name: 'Bob' },
        { id: 3, name: 'Charlie' },
    ];

    const pluckName = pluck('name');
    const pluckId = pluck('id');

    const names = pluckName(users);
    expectTypeOf(names).toEqualTypeOf<string[]>();

    const ids = pluckId(users);
    expectTypeOf(ids).toEqualTypeOf<number[]>();

    expect(ids).toEqual([1, 2, 3]);
    expect(names).toEqual(['Alice', 'Bob', 'Charlie']);
});