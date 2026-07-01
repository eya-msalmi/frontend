import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { User } from '../../models/auth.model';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  user: User | null = null;
  
  // Dummy stats for the UI
  stats = [
    { title: 'Total Employees', value: '142', icon: '👥' },
    { title: 'Pending Leaves', value: '8', icon: '🏖️' },
    { title: 'Open Roles', value: '5', icon: '💼' },
    { title: 'Active Tasks', value: '34', icon: '📋' }
  ];

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.user = this.authService.currentUser();
  }

  logout(): void {
    this.authService.logout();
  }
}
