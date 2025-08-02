import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  users = [
    { username: 'johndoe', email: 'john@example.com' },
    { username: 'janedoe', email: 'jane@example.com' },
    { username: 'admin', email: 'admin@example.com' },
    { username: 'samae', email: 'samae@company.com' },
    { username: 'mohamed', email: 'mohamed@company.com' },
    { username: 'fatima', email: 'fatima@company.com' },
    { username: 'ali', email: 'ali@company.com' },
    { username: 'lina', email: 'lina@company.com' },
    { username: 'ahmed', email: 'ahmed@company.com' },
    { username: 'sara', email: 'sara@company.com' }
  ];

  currentPage = 1;
  pageSize = 5;

  get pagedUsers() {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.users.slice(start, start + this.pageSize);
  }

  get totalPages() {
    return Math.ceil(this.users.length / this.pageSize);
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }

  prevPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  constructor(private router: Router) {}

  goToAddEmployee() {
    this.router.navigate(['/add-employee']);
  }

  editUser(user: any) {
    // Placeholder for edit action
    alert('Edit user: ' + user.username);
  }
}
