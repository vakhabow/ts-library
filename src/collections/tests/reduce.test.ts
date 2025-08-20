import { expect, test } from 'vitest';
import { reduce } from '../functions/reduce';

test("should rotete the array and return number", () => {
    const sumReducer = (acc: number, value: number) => acc + value;
    const calculateSum = reduce(sumReducer, 0); // 0 - начальное значение аккумулятора

    const numbers = [1, 2, 3, 4, 5];
    const totalSum = calculateSum(numbers);

    expect(totalSum).toBe(15);
})

test("should rotate the array and return the array", () => {
    const countLetters = reduce(
        (acc: Record<string, number>, letter: string) => {
            acc[letter] = (acc[letter] || 0) + 1;
            return acc;
        },
        {}
    );

    const letters = ['a', 'b', 'a', 'c', 'b', 'a'];
    const letterCounts = countLetters(letters);

    expect(letterCounts).toEqual({ a: 3, b: 2, c: 1 })
})