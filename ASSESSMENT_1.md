# Assignment 1 Assessment — Angular Frontend (Student Management System)

## Project Location

`student-management-ui/` (standalone Angular 19.2 application using in-memory `StudentService`)

## Functional Requirements Checklist

| Feature | Route / Location | Status (Code Ready) |
| --- | --- | --- |
| Dashboard / Home (total students, active courses, average age, course breakdown, recent students) | `/dashboard` | Implemented |
| Add Student (reactive form + validation + clear on save) | `/students/add` | Implemented |
| View Students (responsive table with course badges) | `/students` | Implemented |
| Search Students (name, email, or course; non-destructive) | `/students` | Implemented |
| Edit Student (pre-filled form; updates selected student only) | `/students/edit/:id` | Implemented |
| Delete Student (confirmation modal before deletion) | `/students` | Implemented |
| Validation & Feedback (required, min length, email format, duplicate email, integer age 16–100) | Form & List banners | Implemented |
| Empty States (no students / no matching search results) | `/students` | Implemented |

## Angular Concepts Summary (Workbook Section 7)

1. **Component, Template & Styles:** A component is a self-contained UI unit combining a TypeScript class (state & logic), an HTML template (view), and scoped CSS styles.
2. **Service:** An `@Injectable` class (such as `StudentService`) that separates shared data and CRUD logic from UI components.
3. **Dependency Injection (DI):** Angular automatically supplies required dependencies (like `StudentService`, `FormBuilder`, `Router`) through the constructor rather than manual `new` calls.
4. **Data Binding:**
   - Interpolation: `{{ totalStudents }}`
   - Property binding: `[style.width.%]="stat.percentage"`
   - Event binding: `(click)="confirmDelete()"`, `(ngSubmit)="onSubmit()"`
   - Two-way binding: `[(ngModel)]="searchQuery"`
5. **Directives & Control Flow:** Angular 19 uses built-in `@if` / `@else`, `@for (...; track ...)` instead of legacy `*ngIf` / `*ngFor` for cleaner syntax and optimized DOM updates.
6. **Routing & Model/Interface:** `app.routes.ts` maps URLs to components rendered in `<router-outlet />`. The `Student` TypeScript interface enforces a consistent data contract across the app.
7. **Component vs Service:** Components manage the screen and user events; services manage shared state, data access, and business rules.

## Submission Requirements

- [ ] GitHub repository link: `https://github.com/pravalika-131/student-management-ui`
- [ ] Screenshot 1: Dashboard view
- [ ] Screenshot 2: Student List with search results
- [ ] Screenshot 3: Add / Edit Student Form (including validation errors)
- [ ] Short 3–5 minute demo: add 2 students, search, edit, delete with confirmation, show validation errors
