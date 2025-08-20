import { expect, test } from 'vitest';
import { uniqBy } from '../functions/unuqBy';
import { prop } from '../../higher-order-functions/functions/prop';

test('should get uniq values frim prop', () => {
    const products = [
        { id: 1, name: 'Apple' },
        { id: 2, name: 'Banana' },
        { id: 1, name: 'Apple' }, // дубликат
        { id: 3, name: 'Orange' },
    ];
    const uniqueById = uniqBy(prop('id'));
    const uniqueProducts = uniqueById(products);

    const result = [
        { id: 1, name: 'Apple' },
        { id: 2, name: 'Banana' },
        { id: 3, name: 'Orange' },
    ];

    expect(uniqueProducts).toEqual(result);
})