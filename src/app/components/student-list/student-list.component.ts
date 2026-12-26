import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FlashMessage, Student } from '../../models/student';
import { StudentService } from '../../services/student.service';

/**
 * StudentListComponent displays all students, supports live searching by
 * name/email/course, and provides Edit and confirmed Delete actions.
 */
@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './student-list.component.html',
  styleUrl: './student-list.component.css'
})
export class StudentListComponent implements OnInit {
  searchQuery = '';
  students: Student[] = [];
  totalCount = 0;
  feedback: FlashMessage | null = null;
  studentPendingDelete: Student | null = null;

  constructor(private readonly studentService: StudentService) {}

  ngOnInit(): void {
    this.feedback = this.studentService.consumeFlashMessage();
    this.refreshList();
  }

  /**
   * Filters students using StudentService without deleting records from storage.
   */
  onSearchChange(): void {
    this.refreshList();
  }

  clearSearch(): void {
    this.searchQuery = '';
    this.refreshList();
  }

  /**
   * Opens the confirmation modal for the chosen student before deletion.
   */
  requestDelete(student: Student): void {
    this.studentPendingDelete = student;
  }

  cancelDelete(): void {
    this.studentPendingDelete = null;
  }

  /**
   * Deletes the confirmed student and refreshes the visible list.
   */
  confirmDelete(): void {
    if (!this.studentPendingDelete) {
      return;
    }

    const result = this.studentService.deleteStudent(this.studentPendingDelete.id);
    this.feedback = {
      type: result.success ? 'success' : 'error',
      text: result.message
    };
    this.studentPendingDelete = null;
    this.refreshList();
  }

  dismissFeedback(): void {
    this.feedback = null;
  }

  private refreshList(): void {
    this.totalCount = this.studentService.getStudents().length;
    this.students = this.studentService.searchStudents(this.searchQuery);
  }
}
