import { expect, test } from 'vitest';
import { sortBy } from '../functions/sortBy';
import { prop } from '../../higher-order-functions/functions/prop';

const users = [
    { name: 'Fred', age: 48 },
    { name: 'Barney', age: 34 },
    { name: 'Fred', age: 40 },
    { name: 'Barney', age: 36 },
];

test('accept functions comparators. if first function return the same value, will use second function. test with one function', () => {

    const sortByAge = sortBy(prop('age'));
    const sortedByAge = sortByAge(users);

    const result = [
        { name: 'Barney', age: 34 },
        { name: 'Barney', age: 36 },
        { name: 'Fred', age: 40 },
        { name: 'Fred', age: 48 }
    ]

    expect(sortedByAge).toEqual(result);
});
