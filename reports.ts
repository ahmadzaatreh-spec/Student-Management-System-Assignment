
import type { Student } from "./interfaces";
import { fetchStudents } from "./asyncService";
import {
    calculateAverageGrade,
    getTopStudent,
    displayStudent
} from "./studentService";

// Display a student report
export function displayStudentReport(student: Student): void {
    displayStudent(student);
}

// Display all students
export async function displayAllStudentsReport(): Promise<void> {
    const students = await fetchStudents();

    console.log("\n===== ALL STUDENTS =====");

    students.forEach(displayStudentReport);
}

// Display passed students
export async function displayPassedStudents(): Promise<void> {
    const students = await fetchStudents();

    const passedStudents = students.filter(
        student => calculateAverageGrade(student.grades) >= 50
    );

    console.log("\n===== PASSED STUDENTS =====");

    passedStudents.forEach(displayStudentReport);
}

// Display failed students
export async function displayFailedStudents(): Promise<void> {
    const students = await fetchStudents();

    const failedStudents = students.filter(
        student => calculateAverageGrade(student.grades) < 50
    );

    console.log("\n===== FAILED STUDENTS =====");

    failedStudents.forEach(displayStudentReport);
}

// Display top student
export async function displayTopStudent(): Promise<void> {
    const students = await fetchStudents();
    const topStudent = getTopStudent(students);

    if (!topStudent) {
        console.log("No students found!");
        return;
    }

    const average = calculateAverageGrade(topStudent.grades);

    console.log("\n===== TOP STUDENT =====");
    console.log(`Top Student: ${topStudent.name}`);
    console.log(`Average Grade: ${average.toFixed(2)}`);
}
