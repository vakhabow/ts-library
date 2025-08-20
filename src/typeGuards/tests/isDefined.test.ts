import { expect, test } from "vitest";
import { isDefined } from "../functions/isDefined";
import { expectTypeOf } from "vitest";

function returnSomthOrNull() {
  return Math.random() > 0.5 ? "sont" : null;
}
function returnSomthOrUndefined() {
  return Math.random() > 0.5 ? "sont" : undefined;
}

function acceptOnlyString(string: string) {
  console.log("str", string);
}

test("should check that value is not null or undefined", () => {
  expect(isDefined(null)).toBe(false);
  expect(isDefined(undefined)).toBe(false);

  expect(isDefined("")).toBe(true);
  expect(isDefined(false)).toBe(true);
  expect(isDefined(0)).toBe(true);
  expect(isDefined(NaN)).toBe(true);

  expect(isDefined("text")).toBe(true);
  expect(isDefined(42)).toBe(true);
  expect(isDefined({})).toBe(true);
  expect(isDefined([])).toBe(true);

  const value: (string | null | undefined)[] = ["a", null, "b", undefined];
  const result = value.filter(isDefined);

  const nullable: string | null = returnSomthOrNull();
  const undefineable: string | undefined = returnSomthOrUndefined();

  expectTypeOf(nullable).toEqualTypeOf<string | null>();

  if (isDefined(nullable)) {
    expectTypeOf(nullable).toEqualTypeOf<string>();
    acceptOnlyString(nullable);
  }

  expectTypeOf(undefineable).toEqualTypeOf<string | undefined>();
  if (isDefined(undefineable)) {
    expectTypeOf(undefineable).toEqualTypeOf<string>();
    acceptOnlyString(undefineable);
  }

  expect(result).toEqual(["a", "b"]);
});

test("should narror nullable type", () => {
  const nullable = returnSomthOrNull();
  expectTypeOf(nullable).toEqualTypeOf<string | null>();

  if (isDefined(nullable)) {
    expectTypeOf(nullable).toEqualTypeOf<string>();
  }
});

test("should narror undefineable type", () => {
  const undefineable = returnSomthOrUndefined();
  expectTypeOf(undefineable).toEqualTypeOf<string | undefined>();

  if (isDefined(undefineable)) {
    expectTypeOf(undefineable).toEqualTypeOf<string>();
  }
});
