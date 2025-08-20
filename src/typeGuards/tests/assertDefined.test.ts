import { expect, test } from 'vitest';
import { assertDefined } from '../functions/assertDefined';
import { expectTypeOf } from 'vitest';

const generateString = (): string | undefined => "HELLO";

test('should claim that value is defined', () => {
    // Arrange
    const value: string | undefined = generateString();    
    expectTypeOf(value).toEqualTypeOf<string | undefined>();

    // Act
    assertDefined(value);

    // Assert
    expectTypeOf(value).toEqualTypeOf<string>();
    expect(value.toUpperCase()).toBe('HELLO');
});

test('should claim that value is not defined', () => {
    const value: string | undefined = undefined;

    expect(() => assertDefined(value)).toThrow('value is not defined');
});