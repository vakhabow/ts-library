import { expect, test } from 'vitest';
import { ensureDefined } from '../functions/ensureDefined';
import { expectTypeOf } from 'vitest';

const generateString = (): string | undefined => "hello";

test('shold return passed value, if this is defined', () => {
    const value = generateString();
    expectTypeOf(value).toEqualTypeOf<string | undefined>();
    
    const result = ensureDefined(value);
    expectTypeOf(result).toEqualTypeOf<string>();

    expect(result).toBe('hello');
});

test('should return passed value, if this is not defined', () => {
    const value: string | undefined = undefined;

    expect(() => ensureDefined(value)).toThrowError("Значение не определено");
});