"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getItemById = getItemById;
exports.validateAge = validateAge;
exports.validateGrades = validateGrades;
function getItemById(items, id) {
    return items.find(item => item.id === id);
}
function validateAge(age) {
    if (!Number.isFinite(age) || age < 0) {
        throw new Error("Invalid age!");
    }
}
function validateGrades(grades) {
    const isValid = grades.every(grade => Number.isFinite(grade) &&
        grade >= 0 &&
        grade <= 100);
    if (!isValid) {
        throw new Error("Invalid grades!");
    }
}
