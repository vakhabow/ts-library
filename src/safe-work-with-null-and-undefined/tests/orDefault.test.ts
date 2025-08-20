import { expect, test } from 'vitest';
import { orDefault } from '../functions/orDefault';

test('should create fuction that accept a value. if this is null return original value', () => {
    const provideDefaultGreeting = orDefault('Hello, guest!');

    const userGreeting1 = provideDefaultGreeting('Welcome, Alice!');
    const userGreeting2 = provideDefaultGreeting(null);
    const userGreeting3 = provideDefaultGreeting(undefined);

    expect(userGreeting1).toBe('Welcome, Alice!');
    expect(userGreeting2).toBe('Hello, guest!');
    expect(userGreeting3).toBe('Hello, guest!');
});