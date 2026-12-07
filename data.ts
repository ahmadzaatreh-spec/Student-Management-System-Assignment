
import type { Student, Teacher, Course } from "./interfaces";
import { StudentClass, TeacherClass } from "./models";

export const students: Student[] = [
    new StudentClass(1, "Ahmad", 20, [85, 90, 75], [1, 2]),
    new StudentClass(2, "Sara", 21, [95, 95, 95], [1, 3]),
    new StudentClass(3, "Omar", 19, [30, 40, 50], [2, 3]),
    new StudentClass(4, "Ali", 20, [70, 80, 75], [1, 2]),
    new StudentClass(5, "Lina", 22, [40, 45, 50], [2, 3])
];

export const teachers: Teacher[] = [
    new TeacherClass(1, "Mohammad", 35, "Programming"),
    new TeacherClass(2, "Khaled", 40, "Mathematics")
];

export const courses: Course[] = [
    {
        id: 1,
        courseName: "Programming",
        teacherId: 1,
        studentIds: [1, 2, 4]
    },
    {
        id: 2,
        courseName: "Mathematics",
        teacherId: 2,
        studentIds: [1, 3, 4, 5]
    },
    {
        id: 3,
        courseName: "Web Development",
        teacherId: 1,
        studentIds: [2, 3, 5]
    }
];
