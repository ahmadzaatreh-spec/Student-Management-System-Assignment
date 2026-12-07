
import type { Student } from "./interfaces";
import { students } from "./data";
import {
    findStudent,
    addStudent,
    calculateAverageGrade
} from "./studentService";

// Fetch all students
export function fetchStudents(): Promise<Student[]> {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve([...students]);
        }, 2000);
    });
}

// Fetch student by ID
export function fetchStudentById(id: number): Promise<Student> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const student = findStudent(id);

            if (!student) {
                reject(
                    new Error(`Student with ID ${id} not found!`)
                );
                return;
            }

            resolve(student);
        }, 1000);
    });
}

// Add student asynchronously
export function addStudentAsync(student: Student): Promise<string> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            try {
                addStudent(student);

                resolve("Student added successfully!");
            } catch (error) {
                reject(error);
            }
        }, 1000);
    });
}

// Calculate student average asynchronously
export async function getStudentAverage(id: number): Promise<number> {
    const student = await fetchStudentById(id);

    return calculateAverageGrade(student.grades);
}
