import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppService } from '../../services/app.service';
import { Employee } from '../../models/app.models';

@Component({
  selector: 'app-employees',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employees.component.html',
  styleUrls: ['./employees.component.css']
})
export class EmployeesComponent implements OnInit {
  employees: Employee[] = [];
  isLoading = true;

  constructor(private appService: AppService) {}

  ngOnInit(): void {
    // For demo purposes, we will mock data if API fails
    this.appService.getEmployees().subscribe({
      next: (data) => {
        this.employees = data;
        this.isLoading = false;
      },
      error: () => {
        this.employees = [
          { id: 1, firstName: 'John', lastName: 'Doe', position: 'Software Engineer', hireDate: '2023-01-15', department: { id: 1, name: 'Engineering', description: '' }, team: { id: 1, name: 'Frontend', department: { id: 1, name: 'Engineering', description: ''} } },
          { id: 2, firstName: 'Jane', lastName: 'Smith', position: 'HR Manager', hireDate: '2022-11-01', department: { id: 2, name: 'Human Resources', description: '' }, team: { id: 2, name: 'Recruitment', department: { id: 2, name: 'Human Resources', description: ''} } }
        ];
        this.isLoading = false;
      }
    });
  }
}
