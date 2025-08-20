import { expect, test } from 'vitest';
import { groupBy } from '../functions/groupBy';

test('should accept array and group by params and return object', () => {
    const students = [
        { name: 'Alice', grade: 'A' },
        { name: 'Bob', grade: 'B' },
        { name: 'Charlie', grade: 'A' },
    ];

    const groupByGrade = groupBy((student: { grade: string }) => student.grade);
    const studentsByGrade = groupByGrade(students);

    const result = {
        'A': [{ name: 'Alice', grade: 'A' }, { name: 'Charlie', grade: 'A' }],
        'B': [{ name: 'Bob', grade: 'B' }]
    }

    expect(studentsByGrade).toEqual(result);
});

test('should accept array and group by params and return object with keys', () => {
    const numbers = [1.3, 2.1, 2.4, 3.5, 1.2];
    const groupByFloor = groupBy(Math.floor);
    const numbersByFloor = groupByFloor(numbers);

    const result = {
        '1': [1.3, 1.2],
        '2': [2.1, 2.4],
        '3': [3.5]
    };

    expect(numbersByFloor).toEqual(result);
});