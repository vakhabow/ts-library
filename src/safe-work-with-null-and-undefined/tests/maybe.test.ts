import { expect, test } from 'vitest';
import { maybe } from '../functions/maybe';
import { prop } from '../../higher-order-functions/functions/prop';

test('should wrap another function making it safely. if accept null | undefined it doesnt work and return null', () => {
    const getLength = (s: string) => s.length;
    const safeGetLength = maybe(getLength);

    const length1 = safeGetLength('hello');
    const length2 = safeGetLength(null);
    const length3 = safeGetLength(undefined);

    expect(length1).toBe(5);
    expect(length2).toBe(null);
    expect(length3).toBe(null);
})

test('the example with harder logic', () => {
    const user1 = { address: { street: 'Main St' } };
    const street1 = maybe(prop('address'))(user1);

    const user2 = null;
    const street2 = maybe(prop('address'))(user2); // null

    expect(street1).toEqual({ street: 'Main St' });
    expect(street2).toBe(null);
})