# Student Management System — Assignment 1 (Angular Frontend)

Responsive Angular 19 frontend for managing student records using in-memory sample data via `StudentService`. Built as **Assignment 1** of the Progressive Full-Stack Development Practice Assignments (Angular → Spring Framework → Spring Boot + PostgreSQL).

## Features

- **Dashboard (`/dashboard`)** — Total students, active courses count, average age, course distribution bars, recent registrations table, and quick action links.
- **Student Registration Form (`/students/add`)** — Reactive form with real-time validation for:
  - Full Name (required, minimum 2 trimmed characters)
  - Email (required, valid email format, unique across records)
  - Course (required dropdown)
  - Age (required, whole number between 16 and 100)
- **Student List (`/students`)** — Clean responsive table with record counts, empty states, and course badges.
- **Search** — Instant case-insensitive filtering by full name, email, or course without mutating the stored array.
- **Edit Student (`/students/edit/:id`)** — Reuses the form pre-populated with the selected student's data and updates only that record.
- **Delete Student** — Confirmation modal before removing the selected student record.
- **Feedback Banners** — Clear success and error messages for create, update, delete, duplicate email, and missing ID flows.

> **Note:** Assignment 1 stores student records in memory inside `StudentService`. Data resets when the browser performs a full refresh. In Assignment 3, `StudentService` will connect to a Spring Boot REST API backed by PostgreSQL.

## Folder Structure

```text
student-management-ui/
├── angular.json
├── package.json
├── tsconfig.json
├── tsconfig.app.json
└── src/
    ├── index.html
    ├── main.ts
    ├── styles.css
    └── app/
        ├── app.component.ts / .html / .css
        ├── app.config.ts
        ├── app.routes.ts
        ├── models/
        │   └── student.ts
        ├── services/
        │   └── student.service.ts
        └── components/
            ├── dashboard/
            ├── student-list/
            └── student-form/
```

## Getting Started

### Prerequisites

- Node.js (v18.19+ or v20+/v22+) and npm
- Angular CLI (`npm install -g @angular/cli`) — optional if using `npx ng`

### Install & Run

```bash
cd student-management-ui
npm install
ng serve -o
```

If `ng` is not installed globally, run:

```bash
npm start
```

The application opens at `http://localhost:4200`.

### Build

```bash
npm run build
```

## Acceptance Criteria Checklist

- [ ] Application starts successfully using `ng serve`
- [ ] Student form accepts valid values and rejects invalid values
- [ ] Student records are displayed clearly
- [ ] Search works for name, email, and course
- [ ] Edit updates the selected student only
- [ ] Delete removes the selected student only after confirmation
- [ ] UI gives useful feedback for success, errors, and empty results
- [ ] Components and services have separate responsibilities

## Suggested Screenshots for Submission

1. Dashboard view showing summary KPIs and course distribution
2. Student list view with search results
3. Add / Edit student form (including validation messages)
