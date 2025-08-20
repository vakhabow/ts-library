import { expect, test } from "vitest";
import { map } from "../functions/map";
import { expectTypeOf } from "vitest";

test("should create transformer for map", () => {
  const numbers = [1, 2, 3];

  const double = (x: number) => x * 2;
  const mapDouble = map(double);
  
  const doubledNumbers = mapDouble(numbers);

  expectTypeOf(mapDouble).toBeFunction();
  expect(doubledNumbers).toEqual([2, 4, 6]);
});

test("should create transformer for map with string", () => {
  const numbers = [1,2,3];

  const stringify = (value: any) => String(value);
  const stringified = map(stringify);
  
  const strings = stringified(numbers);
  
  expectTypeOf(stringified).toBeFunction();
  expectTypeOf(strings).toEqualTypeOf<Array<string>>();

  expectTypeOf(stringified).toBeFunction();
  expect(strings).toEqual(["1", "2", "3"]);
});
