import { expect, test } from 'vitest';
import { identity } from "../functions/identity";

test("identity should return the value it was given", () => {
    expect(identity(1)).toBe(1);
    const obj = { a: 1 };
    expect(identity(obj)).toBe(obj);
})