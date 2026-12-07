
export interface Person {
    id: number;
    name: string;
    age: number;
}

export interface Student extends Person {
    grades: number[];
    courseIds: number[];
}

export interface Teacher extends Person {
    subject: string;
}

export interface Course {
    id: number;
    courseName: string;
    teacherId: number;
    studentIds: number[];
}
