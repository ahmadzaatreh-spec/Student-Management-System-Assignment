"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.findStudent = findStudent;
exports.addStudent = addStudent;
exports.removeStudent = removeStudent;
exports.calculateAverageGrade = calculateAverageGrade;
exports.displayStudent = displayStudent;
exports.displayStudents = displayStudents;
exports.getTopStudent = getTopStudent;
exports.updateStudentGrades = updateStudentGrades;
const data_1 = require("./data");
const utils_1 = require("./utils");
// Find student
function findStudent(id) {
    return (0, utils_1.getItemById)(data_1.students, id);
}
// Add student
function addStudent(student) {
    if (findStudent(student.id)) {
        throw new Error("Student ID already exists!");
    }
    (0, utils_1.validateAge)(student.age);
    (0, utils_1.validateGrades)(student.grades);
    data_1.students.push(student);
    data_1.courses.forEach(course => {
        if (student.courseIds.includes(course.id)) {
            course.studentIds.push(student.id);
        }
    });
}
// Remove student
function removeStudent(id) {
    const index = data_1.students.findIndex(student => student.id === id);
    if (index === -1) {
        throw new Error(`Student with ID ${id} not found!`);
    }
    data_1.students.splice(index, 1);
    data_1.courses.forEach(course => {
        course.studentIds = course.studentIds.filter(studentId => studentId !== id);
    });
}
// Calculate average grade
function calculateAverageGrade(grades) {
    if (grades.length === 0) {
        return 0;
    }
    const sum = grades.reduce((total, grade) => total + grade, 0);
    return sum / grades.length;
}
// Display a single student
function displayStudent(student) {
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
function displayStudents() {
    data_1.students.forEach(displayStudent);
}
// Get top student
function getTopStudent(studentList = data_1.students) {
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
function updateStudentGrades(id, grades) {
    const student = findStudent(id);
    if (!student) {
        throw new Error(`Student with ID ${id} not found!`);
    }
    (0, utils_1.validateGrades)(grades);
    student.grades = [...grades];
}
