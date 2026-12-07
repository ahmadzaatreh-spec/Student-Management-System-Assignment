"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TeacherClass = exports.StudentClass = exports.SchoolMember = void 0;
const utils_1 = require("./utils");
class SchoolMember {
    id;
    name;
    age;
    constructor(id, name, age) {
        this.id = id;
        this.name = name;
        this.age = age;
        (0, utils_1.validateAge)(age);
    }
    getBasicInfo() {
        return `ID: ${this.id}, Name: ${this.name}, Age: ${this.age}`;
    }
    displayInfo() {
        console.log(this.getBasicInfo());
    }
}
exports.SchoolMember = SchoolMember;
class StudentClass extends SchoolMember {
    courseIds;
    studentGrades = [];
    constructor(id, name, age, grades, courseIds) {
        super(id, name, age);
        this.courseIds = courseIds;
        this.grades = grades;
    }
    get grades() {
        return [...this.studentGrades];
    }
    set grades(grades) {
        (0, utils_1.validateGrades)(grades);
        this.studentGrades = [...grades];
    }
    displayInfo() {
        super.displayInfo();
        console.log(`Grades: ${this.grades.join(", ")}`);
        console.log(`Courses: ${this.courseIds.join(", ")}`);
    }
}
exports.StudentClass = StudentClass;
class TeacherClass extends SchoolMember {
    subject;
    constructor(id, name, age, subject) {
        super(id, name, age);
        this.subject = subject;
    }
    displayInfo() {
        super.displayInfo();
        console.log(`Subject: ${this.subject}`);
    }
}
exports.TeacherClass = TeacherClass;
