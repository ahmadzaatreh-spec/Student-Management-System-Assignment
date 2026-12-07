
export function getItemById<T extends { id: number }>(
    items: T[],
    id: number
): T | undefined {
    return items.find(item => item.id === id);
}

export function validateAge(age: number): void {
    if (!Number.isFinite(age) || age < 0) {
        throw new Error("Invalid age!");
    }
}

export function validateGrades(grades: number[]): void {
    const isValid = grades.every(
        grade =>
            Number.isFinite(grade) &&
            grade >= 0 &&
            grade <= 100
    );

    if (!isValid) {
        throw new Error("Invalid grades!");
    }
}
