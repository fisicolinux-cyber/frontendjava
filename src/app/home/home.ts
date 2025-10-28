import {Component, inject} from '@angular/core';
import {AuthService} from "../core/services/auth";
import {Router} from "@angular/router";
import {CommonModule} from "@angular/common";


@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  private authService = inject(AuthService);
  private router = inject(Router);

  // ✅ CORREÇÃO: Usar getUser() em vez de getUserProfile()
  profile = this.authService.getUser();
  isAdmin = this.authService.isAdmin();

  goToUserList(): void {
    this.router.navigate(['/users']);
  }

  goToDashboard(): void {
    this.router.navigate(['/dashboard']);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}



