import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppService } from '../../services/app.service';
import { Task } from '../../models/app.models';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tasks.component.html',
  styleUrls: ['../employees/employees.component.css']
})
export class TasksComponent implements OnInit {
  tasks: Task[] = [];
  isLoading = true;

  constructor(private appService: AppService) {}

  ngOnInit(): void {
    this.appService.getTasks().subscribe({
      next: (data) => {
        this.tasks = data;
        this.isLoading = false;
      },
      error: () => {
        // Mock data
        this.tasks = [
          { id: 1, title: 'Finish Q4 Report', description: 'Compile financial data.', dueDate: '2023-12-31', status: 'IN_PROGRESS', assignedTo: { firstName: 'Jane', lastName: 'Smith' } as any },
          { id: 2, title: 'Server Maintenance', description: 'Update OS on prod servers.', dueDate: '2023-11-20', status: 'TODO', assignedTo: { firstName: 'John', lastName: 'Doe' } as any }
        ];
        this.isLoading = false;
      }
    });
  }
}
