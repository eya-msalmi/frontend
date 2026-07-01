import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppService } from '../../services/app.service';
import { LeaveRequest } from '../../models/app.models';

@Component({
  selector: 'app-leaves',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './leaves.component.html',
  styleUrls: ['../employees/employees.component.css'] // reusing styles
})
export class LeavesComponent implements OnInit {
  leaves: LeaveRequest[] = [];
  isLoading = true;

  constructor(private appService: AppService) {}

  ngOnInit(): void {
    this.appService.getLeaveRequests().subscribe({
      next: (data) => {
        this.leaves = data;
        this.isLoading = false;
      },
      error: () => {
        // Mock data
        this.leaves = [
          { id: 1, employee: { firstName: 'John', lastName: 'Doe' } as any, startDate: '2023-12-20', endDate: '2023-12-26', type: 'ANNUAL', reason: 'Holidays', status: 'APPROVED' },
          { id: 2, employee: { firstName: 'Jane', lastName: 'Smith' } as any, startDate: '2023-11-15', endDate: '2023-11-16', type: 'SICK', reason: 'Flu', status: 'PENDING' }
        ];
        this.isLoading = false;
      }
    });
  }

  getStatusClass(status: string) {
    if (status === 'APPROVED') return 'badge-success';
    if (status === 'REJECTED') return 'badge-danger';
    return 'badge-warning';
  }
}
