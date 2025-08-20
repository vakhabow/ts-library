import { expect, test } from "vitest";
import { prop } from "../functions/prop";
import { expectTypeOf } from "vitest";

const alice = { name: "Alice", age: 30 };

test("should return function for name and get correct value and type", () => {
    const getName = prop("name");

    expectTypeOf(getName).toBeFunction();

    const name = getName(alice);
    expectTypeOf(name).toEqualTypeOf<string>();
    expect(getName({ name: "Alice" })).toBe("Alice");
});

test("should return function for age and get correct value and type", () => {
    const getAge = prop("age");

    expectTypeOf(getAge).toBeFunction();

    const age = getAge(alice);
    expectTypeOf(age).toEqualTypeOf<number>();
    expect(getAge({ age: 30 })).toBe(30);
});
