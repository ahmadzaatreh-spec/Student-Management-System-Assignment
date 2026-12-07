"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const promises_1 = require("node:readline/promises");
const node_process_1 = require("node:process");
const models_1 = require("./models");
const data_1 = require("./data");
const utils_1 = require("./utils");
const studentService_1 = require("./studentService");
const asyncService_1 = require("./asyncService");
const reports_1 = require("./reports");
const rl = (0, promises_1.createInterface)({
    input: node_process_1.stdin,
    output: node_process_1.stdout
});
// Display menu
function displayMenu() {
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
async function readNumber(message) {
    const input = (await rl.question(message)).trim();
    const value = Number(input);
    if (input === "" || !Number.isFinite(value)) {
        throw new Error("Invalid number!");
    }
    return value;
}
// Read an array of numbers
async function readNumbers(message) {
    const input = await rl.question(message);
    const values = input.split(",").map(value => value.trim());
    const numbers = values.map(Number);
    if (values.some(value => value === "") ||
        numbers.some(number => !Number.isFinite(number))) {
        throw new Error("Invalid numbers!");
    }
    return numbers;
}
// Handle errors
function handleError(error) {
    if (error instanceof Error) {
        console.log(`Error: ${error.message}`);
    }
    else {
        console.log("An unknown error occurred.");
    }
}
// Test generic function
function testGenerics() {
    console.log("\n===== GENERIC TESTS =====");
    const student = (0, utils_1.getItemById)(data_1.students, 1);
    const teacher = (0, utils_1.getItemById)(data_1.teachers, 1);
    const course = (0, utils_1.getItemById)(data_1.courses, 1);
    console.log(`Student: ${student?.name}`);
    console.log(`Teacher: ${teacher?.name}`);
    console.log(`Course: ${course?.courseName}`);
}
// Test asynchronous operations
async function testAsyncOperations() {
    console.log("\n===== ASYNC TESTS =====");
    // Using then/catch
    await (0, asyncService_1.fetchStudentById)(1)
        .then(reports_1.displayStudentReport)
        .catch(handleError);
    await (0, asyncService_1.fetchStudentById)(10)
        .then(reports_1.displayStudentReport)
        .catch(handleError);
    // Using async/await
    try {
        const average = await (0, asyncService_1.getStudentAverage)(2);
        console.log(`Sara's Average: ${average.toFixed(2)}`);
    }
    catch (error) {
        handleError(error);
    }
    // Test adding a student and duplicate ID validation
    const testStudent = new models_1.StudentClass(6, "Test Student", 20, [80, 90, 85], [1, 2]);
    let added = false;
    try {
        console.log(await (0, asyncService_1.addStudentAsync)(testStudent));
        added = true;
        console.log(await (0, asyncService_1.addStudentAsync)(testStudent));
    }
    catch (error) {
        handleError(error);
    }
    finally {
        if (added) {
            (0, studentService_1.removeStudent)(testStudent.id);
        }
    }
}
// Handle adding a student
async function handleAddStudent() {
    const id = await readNumber("Enter student ID: ");
    const name = await rl.question("Enter student name: ");
    const age = await readNumber("Enter student age: ");
    const grades = await readNumbers("Enter grades separated by commas: ");
    const courseIds = await readNumbers("Enter course IDs separated by commas: ");
    const student = new models_1.StudentClass(id, name, age, grades, courseIds);
    console.log(await (0, asyncService_1.addStudentAsync)(student));
}
// Handle removing a student
async function handleRemoveStudent() {
    const id = await readNumber("Enter student ID: ");
    (0, studentService_1.removeStudent)(id);
    console.log("Student removed successfully!");
}
// Handle searching for a student
async function handleSearchStudent() {
    const id = await readNumber("Enter student ID: ");
    const student = await (0, asyncService_1.fetchStudentById)(id);
    (0, reports_1.displayStudentReport)(student);
}
// Handle updating grades
async function handleUpdateGrades() {
    const id = await readNumber("Enter student ID: ");
    const grades = await readNumbers("Enter new grades separated by commas: ");
    (0, studentService_1.updateStudentGrades)(id, grades);
    console.log("Grades updated successfully!");
}
// Handle calculating average
async function handleCalculateAverage() {
    const id = await readNumber("Enter student ID: ");
    const average = await (0, asyncService_1.getStudentAverage)(id);
    console.log(`Average: ${average.toFixed(2)}`);
}
// Main function
async function main() {
    console.log("Fetching students...");
    await (0, asyncService_1.fetchStudents)();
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
                    await (0, reports_1.displayAllStudentsReport)();
                    break;
                case 5:
                    await handleUpdateGrades();
                    break;
                case 6:
                    await (0, reports_1.displayTopStudent)();
                    break;
                case 7:
                    await (0, reports_1.displayPassedStudents)();
                    break;
                case 8:
                    await (0, reports_1.displayFailedStudents)();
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
        }
        catch (error) {
            handleError(error);
        }
    }
}
// Start program
main()
    .catch(handleError)
    .finally(() => rl.close());
