import { assertType, expectTypeOf, test } from "vitest";
import { groupBy } from "../../functions/groupBy";

type GroupByType = { name: string; grade: string };

test("groupBy's types work probably", () => {
    expectTypeOf(groupBy).toBeFunction();

    expectTypeOf(groupBy).parameter(0).toBeFunction();

    const students = [
        { name: "Alice", grade: "A" },
        { name: "Bob", grade: "B" },
        { name: "Charlie", grade: "A" },
    ];

    const groupByGrade = groupBy((student: { name: string; grade: string }) => student.grade);

    expectTypeOf(groupByGrade).toEqualTypeOf<(array: GroupByType[]) => Record<string, GroupByType[]>>();

    const studentsByGrade = groupByGrade(students);

    expectTypeOf(studentsByGrade).toEqualTypeOf<Record<string, GroupByType[]>>();

    //@ts-expect-error
    assertType<numberRecord<string, GroupByType[]>>(groupByGrade);

    //@ts-expect-error
    assertType<(array: GroupByType) => Record<string, GroupByType[]>>(studentsByGrade);

});