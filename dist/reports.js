"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.displayStudentReport = displayStudentReport;
exports.displayAllStudentsReport = displayAllStudentsReport;
exports.displayPassedStudents = displayPassedStudents;
exports.displayFailedStudents = displayFailedStudents;
exports.displayTopStudent = displayTopStudent;
const asyncService_1 = require("./asyncService");
const studentService_1 = require("./studentService");
// Display a student report
function displayStudentReport(student) {
    (0, studentService_1.displayStudent)(student);
}
// Display all students
async function displayAllStudentsReport() {
    const students = await (0, asyncService_1.fetchStudents)();
    console.log("\n===== ALL STUDENTS =====");
    students.forEach(displayStudentReport);
}
// Display passed students
async function displayPassedStudents() {
    const students = await (0, asyncService_1.fetchStudents)();
    const passedStudents = students.filter(student => (0, studentService_1.calculateAverageGrade)(student.grades) >= 50);
    console.log("\n===== PASSED STUDENTS =====");
    passedStudents.forEach(displayStudentReport);
}
// Display failed students
async function displayFailedStudents() {
    const students = await (0, asyncService_1.fetchStudents)();
    const failedStudents = students.filter(student => (0, studentService_1.calculateAverageGrade)(student.grades) < 50);
    console.log("\n===== FAILED STUDENTS =====");
    failedStudents.forEach(displayStudentReport);
}
// Display top student
async function displayTopStudent() {
    const students = await (0, asyncService_1.fetchStudents)();
    const topStudent = (0, studentService_1.getTopStudent)(students);
    if (!topStudent) {
        console.log("No students found!");
        return;
    }
    const average = (0, studentService_1.calculateAverageGrade)(topStudent.grades);
    console.log("\n===== TOP STUDENT =====");
    console.log(`Top Student: ${topStudent.name}`);
    console.log(`Average Grade: ${average.toFixed(2)}`);
}
