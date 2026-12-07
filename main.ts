
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";

import { StudentClass } from "./models";
import { students, teachers, courses } from "./data";
import { getItemById } from "./utils";

import {
    removeStudent,
    updateStudentGrades
} from "./studentService";

import {
    fetchStudents,
    fetchStudentById,
    addStudentAsync,
    getStudentAverage
} from "./asyncService";

import {
    displayStudentReport,
    displayAllStudentsReport,
    displayTopStudent,
    displayPassedStudents,
    displayFailedStudents
} from "./reports";

const rl = createInterface({
    input: stdin,
    output: stdout
});

// Display menu
function displayMenu(): void {
    console.log(`
===== STUDENT MANAGEMENT SYSTEM =====

1. Add Student
2. Remove Student
3. Search Student
4. Display All Students
5. Update Student Grades
6. Display Top Student
7. Display Passed Students
8. Display Failed Students
9. Calculate Student Average
0. Exit
`);
}

// Read a single number
async function readNumber(message: string): Promise<number> {
    const input = (await rl.question(message)).trim();
    const value = Number(input);

    if (input === "" || !Number.isFinite(value)) {
        throw new Error("Invalid number!");
    }

    return value;
}

// Read an array of numbers
async function readNumbers(message: string): Promise<number[]> {
    const input = await rl.question(message);

    const values = input.split(",").map(
        value => value.trim()
    );

    const numbers = values.map(Number);

    if (
        values.some(value => value === "") ||
        numbers.some(number => !Number.isFinite(number))
    ) {
        throw new Error("Invalid numbers!");
    }

    return numbers;
}

// Handle errors
function handleError(error: unknown): void {
    if (error instanceof Error) {
        console.log(`Error: ${error.message}`);
    } else {
        console.log("An unknown error occurred.");
    }
}

// Test generic function
function testGenerics(): void {
    console.log("\n===== GENERIC TESTS =====");

    const student = getItemById(students, 1);
    const teacher = getItemById(teachers, 1);
    const course = getItemById(courses, 1);

    console.log(`Student: ${student?.name}`);
    console.log(`Teacher: ${teacher?.name}`);
    console.log(`Course: ${course?.courseName}`);
}

// Test asynchronous operations
async function testAsyncOperations(): Promise<void> {
    console.log("\n===== ASYNC TESTS =====");

    // Using then/catch
    await fetchStudentById(1)
        .then(displayStudentReport)
        .catch(handleError);

    await fetchStudentById(10)
        .then(displayStudentReport)
        .catch(handleError);

    // Using async/await
    try {
        const average = await getStudentAverage(2);

        console.log(`Sara's Average: ${average.toFixed(2)}`);
    } catch (error) {
        handleError(error);
    }

    // Test adding a student and duplicate ID validation
    const testStudent = new StudentClass(
        6,
        "Test Student",
        20,
        [80, 90, 85],
        [1, 2]
    );

    let added = false;

    try {
        console.log(await addStudentAsync(testStudent));
        added = true;

        console.log(await addStudentAsync(testStudent));
    } catch (error) {
        handleError(error);
    } finally {
        if (added) {
            removeStudent(testStudent.id);
        }
    }
}

// Handle adding a student
async function handleAddStudent(): Promise<void> {
    const id = await readNumber("Enter student ID: ");
    const name = await rl.question("Enter student name: ");
    const age = await readNumber("Enter student age: ");

    const grades = await readNumbers(
        "Enter grades separated by commas: "
    );

    const courseIds = await readNumbers(
        "Enter course IDs separated by commas: "
    );

    const student = new StudentClass(
        id,
        name,
        age,
        grades,
        courseIds
    );

    console.log(await addStudentAsync(student));
}

// Handle removing a student
async function handleRemoveStudent(): Promise<void> {
    const id = await readNumber("Enter student ID: ");

    removeStudent(id);

    console.log("Student removed successfully!");
}

// Handle searching for a student
async function handleSearchStudent(): Promise<void> {
    const id = await readNumber("Enter student ID: ");
    const student = await fetchStudentById(id);

    displayStudentReport(student);
}

// Handle updating grades
async function handleUpdateGrades(): Promise<void> {
    const id = await readNumber("Enter student ID: ");

    const grades = await readNumbers(
        "Enter new grades separated by commas: "
    );

    updateStudentGrades(id, grades);

    console.log("Grades updated successfully!");
}

// Handle calculating average
async function handleCalculateAverage(): Promise<void> {
    const id = await readNumber("Enter student ID: ");
    const average = await getStudentAverage(id);

    console.log(`Average: ${average.toFixed(2)}`);
}

// Main function
async function main(): Promise<void> {
    console.log("Fetching students...");

    await fetchStudents();

    console.log("Students loaded successfully!");

    testGenerics();
    await testAsyncOperations();

    let running = true;

    while (running) {
        displayMenu();

        try {
            const choice = await readNumber("Enter your choice: ");

            switch (choice) {
                case 1:
                    await handleAddStudent();
                    break;

                case 2:
                    await handleRemoveStudent();
                    break;

                case 3:
                    await handleSearchStudent();
                    break;

                case 4:
                    await displayAllStudentsReport();
                    break;

                case 5:
                    await handleUpdateGrades();
                    break;

                case 6:
                    await displayTopStudent();
                    break;

                case 7:
                    await displayPassedStudents();
                    break;

                case 8:
                    await displayFailedStudents();
                    break;

                case 9:
                    await handleCalculateAverage();
                    break;

                case 0:
                    running = false;
                    console.log("Goodbye!");
                    break;

                default:
                    console.log("Invalid choice!");
            }
        } catch (error) {
            handleError(error);
        }
    }
}

// Start program
main()
    .catch(handleError)
    .finally(() => rl.close());
