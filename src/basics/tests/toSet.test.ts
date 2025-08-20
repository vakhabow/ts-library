import {expect, test} from 'vitest';
import { toSet } from '../functions/toSet';

test('toSet should transform array to Set', () => {
    const array = [1, 2, 2, 3];;

    expect(toSet(array)).toBeInstanceOf(Set);
    expect(toSet([])).toBeInstanceOf(Set);
})