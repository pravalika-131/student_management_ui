import { Injectable } from '@angular/core';
import { FlashMessage, Student, StudentPayload } from '../models/student';

export interface ServiceResult<T> {
  success: boolean;
  data?: T;
  message: string;
}

/**
 * StudentService manages all student records and CRUD operations.
 * In Assignment 1, it stores sample records in memory.
 * In Assignment 3, this service will be updated to call Spring Boot REST APIs via HttpClient.
 */
@Injectable({
  providedIn: 'root'
})
export class StudentService {
  /** Available training institute courses */
  readonly availableCourses: string[] = [
    'Java',
    'Python',
    'Angular',
    'Data Engineering',
    'Spring Boot',
    'Full-Stack Development'
  ];

  /** Sample in-memory student records (reset on full browser refresh) */
  private students: Student[] = [
    {
      id: 1,
      fullName: 'Rahul Sharma',
      email: 'rahul.sharma@example.com',
      course: 'Java',
      age: 22
    },
    {
      id: 2,
      fullName: 'Priya Nair',
      email: 'priya.nair@example.com',
      course: 'Angular',
      age: 21
    },
    {
      id: 3,
      fullName: 'Arjun Patel',
      email: 'arjun.patel@example.com',
      course: 'Data Engineering',
      age: 24
    },
    {
      id: 4,
      fullName: 'Sneha Reddy',
      email: 'sneha.reddy@example.com',
      course: 'Python',
      age: 23
    },
    {
      id: 5,
      fullName: 'Karthik Verma',
      email: 'karthik.verma@example.com',
      course: 'Java',
      age: 25
    }
  ];

  private nextId = 6;
  private flashMessage: FlashMessage | null = null;

  /**
   * Returns a shallow copy of all students so components cannot mutate internal state directly.
   */
  getStudents(): Student[] {
    return this.students.map((student) => ({ ...student }));
  }

  /**
   * Finds a single student by ID. Returns undefined if no matching student exists.
   */
  getStudentById(id: number): Student | undefined {
    const found = this.students.find((student) => student.id === id);
    return found ? { ...found } : undefined;
  }

  /**
   * Checks whether an email is already used by another student (case-insensitive).
   */
  isEmailTaken(email: string, excludeId?: number): boolean {
    const normalized = email.trim().toLowerCase();
    return this.students.some(
      (student) =>
        student.email.toLowerCase() === normalized &&
        student.id !== excludeId
    );
  }

  /**
   * Validates and adds a new student record with an auto-generated ID.
   */
  addStudent(payload: StudentPayload): ServiceResult<Student> {
    const cleaned = this.normalizePayload(payload);

    if (this.isEmailTaken(cleaned.email)) {
      return {
        success: false,
        message: `A student with email "${cleaned.email}" is already registered.`
      };
    }

    const newStudent: Student = {
      id: this.nextId++,
      ...cleaned
    };

    this.students.push(newStudent);

    return {
      success: true,
      data: { ...newStudent },
      message: `Student "${newStudent.fullName}" was registered successfully (ID #${newStudent.id}).`
    };
  }

  /**
   * Updates only the student matching the supplied ID.
   */
  updateStudent(id: number, payload: StudentPayload): ServiceResult<Student> {
    const index = this.students.findIndex((student) => student.id === id);
    if (index === -1) {
      return {
        success: false,
        message: `Student with ID #${id} was not found.`
      };
    }

    const cleaned = this.normalizePayload(payload);

    if (this.isEmailTaken(cleaned.email, id)) {
      return {
        success: false,
        message: `Another student is already using email "${cleaned.email}".`
      };
    }

    const updatedStudent: Student = { id, ...cleaned };
    this.students[index] = updatedStudent;

    return {
      success: true,
      data: { ...updatedStudent },
      message: `Student "${updatedStudent.fullName}" (ID #${id}) was updated successfully.`
    };
  }

  /**
   * Deletes the student matching the supplied ID.
   */
  deleteStudent(id: number): ServiceResult<Student> {
    const index = this.students.findIndex((student) => student.id === id);
    if (index === -1) {
      return {
        success: false,
        message: `Student with ID #${id} was not found.`
      };
    }

    const [removed] = this.students.splice(index, 1);

    return {
      success: true,
      data: { ...removed },
      message: `Student "${removed.fullName}" (ID #${removed.id}) was deleted.`
    };
  }

  /**
   * Filters students by full name, email, or course without modifying the original array.
   */
  searchStudents(query: string): Student[] {
    const term = query.trim().toLowerCase();
    if (!term) {
      return this.getStudents();
    }

    return this.students
      .filter(
        (student) =>
          student.fullName.toLowerCase().includes(term) ||
          student.email.toLowerCase().includes(term) ||
          student.course.toLowerCase().includes(term)
      )
      .map((student) => ({ ...student }));
  }

  /**
   * Computes summary counts for each course currently represented in the student list.
   */
  getCourseSummary(): { course: string; count: number; percentage: number }[] {
    const total = this.students.length;
    if (total === 0) {
      return [];
    }

    const counts = new Map<string, number>();
    for (const student of this.students) {
      counts.set(student.course, (counts.get(student.course) ?? 0) + 1);
    }

    return Array.from(counts.entries())
      .map(([course, count]) => ({
        course,
        count,
        percentage: Math.round((count / total) * 100)
      }))
      .sort((a, b) => b.count - a.count || a.course.localeCompare(b.course));
  }

  /**
   * Returns the average age of registered students (0 if no students exist).
   */
  getAverageAge(): number {
    if (this.students.length === 0) {
      return 0;
    }
    const sum = this.students.reduce((acc, student) => acc + student.age, 0);
    return Math.round((sum / this.students.length) * 10) / 10;
  }

  /**
   * Stores a one-time notification message to display after navigating to another view.
   */
  setFlashMessage(message: FlashMessage): void {
    this.flashMessage = message;
  }

  /**
   * Reads and clears the pending one-time notification message.
   */
  consumeFlashMessage(): FlashMessage | null {
    const msg = this.flashMessage;
    this.flashMessage = null;
    return msg;
  }

  private normalizePayload(payload: StudentPayload): StudentPayload {
    return {
      fullName: payload.fullName.trim(),
      email: payload.email.trim().toLowerCase(),
      course: payload.course.trim(),
      age: Number(payload.age)
    };
  }
}
