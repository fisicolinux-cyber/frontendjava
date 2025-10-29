import { MemberService } from './../core/services/member';
import {Component, inject, OnInit} from '@angular/core';
import {UserService} from "../core/services/user";
import {AuthService} from "../core/services/auth";
import {Router, RouterLink} from "@angular/router";
import {UserProfile} from "../core/models/user.model";
import {CommonModule} from "@angular/common";


@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnInit {


  private userService = inject(UserService);
  private authService = inject(AuthService);
  private memberService = inject(MemberService)
  private router = inject(Router);


  profile: UserProfile | null = null;
  isAdmin = false;

  ngOnInit(): void {

    const localUser = this.authService.getUser();

    if (localUser) {
      this.profile = {
        id: 0,
        username: localUser.username,
        role: localUser.role
      };
      this.isAdmin = localUser.role === 'ADMIN';
    }


    this.userService.getMyProfile().subscribe({
      next: (data) => {
        this.profile = data;
        this.isAdmin = data.role === 'ADMIN';
      },
      error: (err) => {
        console.error('Erro ao carregar perfil', err);
      }
    });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

}



