import { Component, OnInit } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators
} from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FlashMessage, StudentPayload } from '../../models/student';
import { StudentService } from '../../services/student.service';

/**
 * Custom validator ensuring trimmed input meets minimum length
 * (prevents whitespace-only names from passing Validators.required).
 */
function trimmedMinLength(min: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = typeof control.value === 'string' ? control.value.trim() : '';
    if (!value) {
      return null;
    }
    return value.length < min ? { minlength: { requiredLength: min, actualLength: value.length } } : null;
  };
}

/**
 * StudentFormComponent handles both creating a new student (/students/add)
 * and editing an existing student (/students/edit/:id).
 */
@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './student-form.component.html',
  styleUrl: './student-form.component.css'
})
export class StudentFormComponent implements OnInit {
  studentForm: FormGroup;
  courses: string[] = [];
  isEditMode = false;
  editingStudentId: number | null = null;
  studentNotFound = false;
  submitted = false;
  feedback: FlashMessage | null = null;

  constructor(
    private readonly fb: FormBuilder,
    private readonly studentService: StudentService,
    private readonly route: ActivatedRoute,
    private readonly router: Router
  ) {
    this.courses = this.studentService.availableCourses;
    this.studentForm = this.fb.group({
      fullName: ['', [Validators.required, trimmedMinLength(2), Validators.maxLength(100)]],
      email: ['', [Validators.required, Validators.email, Validators.maxLength(150)]],
      course: ['', [Validators.required]],
      age: [
        '',
        [
          Validators.required,
          Validators.pattern(/^\d+$/),
          Validators.min(16),
          Validators.max(100)
        ]
      ]
    });
  }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam !== null) {
      this.isEditMode = true;
      const parsedId = Number(idParam);
      if (!Number.isInteger(parsedId) || parsedId <= 0) {
        this.studentNotFound = true;
        return;
      }

      const existing = this.studentService.getStudentById(parsedId);
      if (!existing) {
        this.studentNotFound = true;
        return;
      }

      this.editingStudentId = existing.id;
      this.studentForm.patchValue({
        fullName: existing.fullName,
        email: existing.email,
        course: existing.course,
        age: existing.age
      });
    }
  }

  get fullName(): AbstractControl | null {
    return this.studentForm.get('fullName');
  }

  get email(): AbstractControl | null {
    return this.studentForm.get('email');
  }

  get course(): AbstractControl | null {
    return this.studentForm.get('course');
  }

  get age(): AbstractControl | null {
    return this.studentForm.get('age');
  }

  hasError(control: AbstractControl | null, errorCode?: string): boolean {
    if (!control || !(control.touched || control.dirty || this.submitted)) {
      return false;
    }
    return errorCode ? control.hasError(errorCode) : control.invalid;
  }

  onSubmit(): void {
    this.submitted = true;
    this.feedback = null;

    // Trim whitespace before validating/saving
    const rawName = this.fullName?.value;
    if (typeof rawName === 'string') {
      this.fullName?.setValue(rawName.trim(), { emitEvent: false });
    }

    if (this.studentForm.invalid) {
      this.studentForm.markAllAsTouched();
      this.feedback = {
        type: 'error',
        text: 'Please fix the highlighted validation errors before saving.'
      };
      return;
    }

    const payload: StudentPayload = {
      fullName: String(this.fullName?.value ?? '').trim(),
      email: String(this.email?.value ?? '').trim(),
      course: String(this.course?.value ?? '').trim(),
      age: Number(this.age?.value)
    };

    if (this.isEditMode && this.editingStudentId !== null) {
      const result = this.studentService.updateStudent(this.editingStudentId, payload);
      if (!result.success) {
        this.feedback = { type: 'error', text: result.message };
        return;
      }
      this.studentService.setFlashMessage({ type: 'success', text: result.message });
      this.router.navigate(['/students']);
      return;
    }

    const result = this.studentService.addStudent(payload);
    if (!result.success) {
      this.feedback = { type: 'error', text: result.message };
      return;
    }

    this.feedback = { type: 'success', text: result.message };
    this.resetForm();
  }

  resetForm(): void {
    this.submitted = false;
    this.studentForm.reset({
      fullName: '',
      email: '',
      course: '',
      age: ''
    });
  }

  dismissFeedback(): void {
    this.feedback = null;
  }
}
