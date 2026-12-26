import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Student } from '../../models/student';
import { StudentService } from '../../services/student.service';

interface CourseStat {
  course: string;
  count: number;
  percentage: number;
}

/**
 * DashboardComponent provides an at-a-glance summary of the institute's students,
 * course distribution, recent registrations, and quick navigation actions.
 */
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  totalStudents = 0;
  totalCourses = 0;
  averageAge = 0;
  courseStats: CourseStat[] = [];
  recentStudents: Student[] = [];

  constructor(private readonly studentService: StudentService) {}

  ngOnInit(): void {
    this.loadSummary();
  }

  private loadSummary(): void {
    const students = this.studentService.getStudents();
    this.totalStudents = students.length;
    this.courseStats = this.studentService.getCourseSummary();
    this.totalCourses = this.courseStats.length;
    this.averageAge = this.studentService.getAverageAge();
    // Show the 5 most recently added students first
    this.recentStudents = [...students].reverse().slice(0, 5);
  }
}
