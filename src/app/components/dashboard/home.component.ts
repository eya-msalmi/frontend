import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="welcome-banner glass-panel">
      <div>
        <h1>Welcome back, {{ user?.username }}! 👋</h1>
        <p>Here is what's happening with your organization today.</p>
      </div>
    </div>

    <div class="stats-grid">
      <div class="stat-card glass-panel" *ngFor="let stat of stats">
        <div class="stat-icon">{{ stat.icon }}</div>
        <div class="stat-info">
          <h3>{{ stat.value }}</h3>
          <p>{{ stat.title }}</p>
        </div>
      </div>
    </div>
    
    <div class="widgets-grid">
      <div class="widget glass-panel">
        <h3>Recent Activities</h3>
        <p class="placeholder-text">Audit logs will appear here...</p>
      </div>
      <div class="widget glass-panel">
        <h3>Upcoming Birthdays</h3>
        <p class="placeholder-text">Scheduled notifications will appear here...</p>
      </div>
    </div>
  `,
  styleUrls: ['./dashboard.component.css']
})
export class HomeComponent implements OnInit {
  user: any = null;
  stats = [
    { title: 'Total Employees', value: '142', icon: '👥' },
    { title: 'Pending Leaves', value: '8', icon: '🏖️' },
    { title: 'Open Roles', value: '5', icon: '💼' },
    { title: 'Active Tasks', value: '34', icon: '📋' }
  ];

  constructor(private authService: AuthService) {}

  ngOnInit() {
    this.user = this.authService.currentUser();
  }
}
