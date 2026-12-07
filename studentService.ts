
import type { Student } from "./interfaces";
import { students, courses } from "./data";
import {
    getItemById,
    validateAge,
    validateGrades
} from "./utils";

// Find student
export function findStudent(id: number): Student | undefined {
    return getItemById(students, id);
}

// Add student
export function addStudent(student: Student): void {
    if (findStudent(student.id)) {
        throw new Error("Student ID already exists!");
    }

    validateAge(student.age);
    validateGrades(student.grades);

    students.push(student);

    courses.forEach(course => {
        if (student.courseIds.includes(course.id)) {
            course.studentIds.push(student.id);
        }
    });
}

// Remove student
export function removeStudent(id: number): void {
    const index = students.findIndex(
        student => student.id === id
    );

    if (index === -1) {
        throw new Error(`Student with ID ${id} not found!`);
    }

    students.splice(index, 1);

    courses.forEach(course => {
        course.studentIds = course.studentIds.filter(
            studentId => studentId !== id
        );
    });
}

// Calculate average grade
export function calculateAverageGrade(grades: number[]): number {
    if (grades.length === 0) {
        return 0;
    }

    const sum = grades.reduce(
        (total, grade) => total + grade,
        0
    );

    return sum / grades.length;
}

// Display a single student
export function displayStudent(student: Student): void {
    const average = calculateAverageGrade(student.grades);

    console.log(`ID: ${student.id}`);
    console.log(`Student: ${student.name}`);
    console.log(`Age: ${student.age}`);
    console.log(`Grades: ${student.grades.join(", ")}`);
    console.log(`Courses: ${student.courseIds.join(", ")}`);
    console.log(`Average: ${average.toFixed(2)}`);
    console.log(`Status: ${average >= 50 ? "Passed" : "Failed"}`);
    console.log("--------------------");
}

// Display all students
export function displayStudents(): void {
    students.forEach(displayStudent);
}

// Get top student
export function getTopStudent(
    studentList: Student[] = students
): Student | undefined {
    if (studentList.length === 0) {
        return undefined;
    }

    return studentList.reduce((top, current) => {
        const topAverage = calculateAverageGrade(top.grades);
        const currentAverage = calculateAverageGrade(current.grades);

        return currentAverage > topAverage ? current : top;
    });
}

// Update student grades
export function updateStudentGrades(
    id: number,
    grades: number[]
): void {
    const student = findStudent(id);

    if (!student) {
        throw new Error(`Student with ID ${id} not found!`);
    }

    validateGrades(grades);

    student.grades = [...grades];
}
