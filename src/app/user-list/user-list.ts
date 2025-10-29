import {Component, inject, OnInit} from '@angular/core';
import {UserService} from "../core/services/user";
import {Router} from "@angular/router";
import {User} from "../core/models/user.model";
import {CommonModule} from "@angular/common";


@Component({
  selector: 'app-user-list',
  imports: [CommonModule],
  templateUrl: './user-list.html',
  styleUrl: './user-list.scss',
})
export class UserList implements OnInit {

  private userService = inject(UserService);
  private router = inject(Router);

  users: User[] = [];
  loading = true;
  errorMessage: string | null = null;

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.userService.getAllUsers().subscribe({
      next: (users) => {
        this.users = users;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        if (err.status === 403) {
          this.errorMessage = 'Acesso negado.';
          this.router.navigate(['/dashboard']);
        }
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/dashboard']);
  }
}






