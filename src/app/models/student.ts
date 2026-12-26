/**
 * Student model interface representing a single student record.
 * Used consistently across StudentService and all UI components.
 */
export interface Student {
  id: number;
  fullName: string;
  email: string;
  course: string;
  age: number;
}

/**
 * Payload used when creating or updating a student (before ID is assigned).
 */
export type StudentPayload = Omit<Student, 'id'>;

/**
 * Lightweight UI notification carried across route navigation.
 */
export interface FlashMessage {
  type: 'success' | 'error' | 'info';
  text: string;
}
