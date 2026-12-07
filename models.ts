
import type { Person, Student, Teacher } from "./interfaces";
import { validateAge, validateGrades } from "./utils";

export class SchoolMember implements Person {
    constructor(
        public readonly id: number,
        public name: string,
        public age: number
    ) {
        validateAge(age);
    }

    protected getBasicInfo(): string {
        return `ID: ${this.id}, Name: ${this.name}, Age: ${this.age}`;
    }

    public displayInfo(): void {
        console.log(this.getBasicInfo());
    }
}

export class StudentClass extends SchoolMember implements Student {
    private studentGrades: number[] = [];

    constructor(
        id: number,
        name: string,
        age: number,
        grades: number[],
        public courseIds: number[]
    ) {
        super(id, name, age);
        this.grades = grades;
    }

    public get grades(): number[] {
        return [...this.studentGrades];
    }

    public set grades(grades: number[]) {
        validateGrades(grades);
        this.studentGrades = [...grades];
    }

    public override displayInfo(): void {
        super.displayInfo();

        console.log(`Grades: ${this.grades.join(", ")}`);
        console.log(`Courses: ${this.courseIds.join(", ")}`);
    }
}

export class TeacherClass extends SchoolMember implements Teacher {
    constructor(
        id: number,
        name: string,
        age: number,
        public subject: string
    ) {
        super(id, name, age);
    }

    public override displayInfo(): void {
        super.displayInfo();

        console.log(`Subject: ${this.subject}`);
    }
}
