import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { StudentListComponent } from './components/student-list/student-list.component';
import { StudentFormComponent } from './components/student-form/student-form.component';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent, title: 'Dashboard | Student Management System' },
  { path: 'students', component: StudentListComponent, title: 'Students | Student Management System' },
  { path: 'students/add', component: StudentFormComponent, title: 'Register Student | Student Management System' },
  { path: 'students/edit/:id', component: StudentFormComponent, title: 'Edit Student | Student Management System' },
  { path: '**', redirectTo: 'dashboard' }
];
