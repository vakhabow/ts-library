import { expect, expectTypeOf, test } from "vitest";
import { filter } from "../functions/filter";
import { ad } from "vitest/dist/chunks/reporters.d.BFLkQcL6.js";

test("should accept function predicate and return filtered array", () => {
  const isEven = (x: number) => x % 2 === 0;
  const filterEven = filter(isEven);

  const numbers = [1, 2, 3, 4, 5, 6];
  const evenNumbers = filterEven(numbers);

  expectTypeOf(filterEven).toBeFunction();
  expect(evenNumbers).toEqual([2, 4, 6]);
});

test("should narrow type with type predicate", () => {
  interface BaseUser {
    id: number;
    name: string;
  }
  interface RegularUser extends BaseUser {
    role: "user";
  }

  interface Admin extends BaseUser {
    role: "admin";
  }

  type User = RegularUser | Admin;

  const admin: Admin = {
    id: 1,
    name: "Admin User",
    role: "admin",
  };

  const user: User = {
    id: 2,
    name: "Regular User",
    role: "user",
  };

  const hasAdminRole = (value: User): value is Admin => {
    return value.role === "admin";
  };

  const onlyAdmins = filter(hasAdminRole);

  const mixedArray: User[] = [user, admin];

  const admins = onlyAdmins(mixedArray);

  expectTypeOf(admins).toEqualTypeOf<Admin[]>();
  expect(admins).toEqual([admin]);
});
