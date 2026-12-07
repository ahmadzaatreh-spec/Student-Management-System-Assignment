"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchStudents = fetchStudents;
exports.fetchStudentById = fetchStudentById;
exports.addStudentAsync = addStudentAsync;
exports.getStudentAverage = getStudentAverage;
const data_1 = require("./data");
const studentService_1 = require("./studentService");
// Fetch all students
function fetchStudents() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve([...data_1.students]);
        }, 2000);
    });
}
// Fetch student by ID
function fetchStudentById(id) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const student = (0, studentService_1.findStudent)(id);
            if (!student) {
                reject(new Error(`Student with ID ${id} not found!`));
                return;
            }
            resolve(student);
        }, 1000);
    });
}
// Add student asynchronously
function addStudentAsync(student) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            try {
                (0, studentService_1.addStudent)(student);
                resolve("Student added successfully!");
            }
            catch (error) {
                reject(error);
            }
        }, 1000);
    });
}
// Calculate student average asynchronously
async function getStudentAverage(id) {
    const student = await fetchStudentById(id);
    return (0, studentService_1.calculateAverageGrade)(student.grades);
}
