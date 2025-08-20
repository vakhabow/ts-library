import { expect, test } from 'vitest';
import { maybePipe } from '../functions/maybePipe';
import { prop } from '../../higher-order-functions/functions/prop';


test('should return result if any function in pipe return null', () => {
    const findUser = (id: number): { name: string; addressId?: number } | null => {
        return id === 1 ? { name: 'Alice', addressId: 101 } : null;
    };
    const findAddress = (id: number): { street: string } | null => {
        return id === 101 ? { street: 'Main St' } : null;
    };

    const getStreetByUserId = (id: number) => maybePipe(
        findUser,
        prop('addressId'), 
        findAddress,       
        prop('street')     
    )(id);

    const street1 = getStreetByUserId(1);  
    const street2 = getStreetByUserId(2);  

    expect(street1).toBe('Main St');
    expect(street2).toBe(null);
})