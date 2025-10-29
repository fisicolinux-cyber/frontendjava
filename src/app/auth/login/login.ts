import {Component, inject} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {Router} from "@angular/router";
import {CommonModule} from "@angular/common";
import {AuthService} from "../../core/services/auth";

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {

  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  loginForm!: FormGroup;
  loginError: string | null = null;

  constructor() {

    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
    });

  }

  onSubmit(): void {
    this.loginError = null;
    if (this.loginForm.invalid) {
      this.loginError = 'Por favor, preencha o nome de usuário e a senha.';
      return;
    }
    const { username, password } = this.loginForm.value;
    this.authService.login({ username, password }).subscribe({
      next: () => {
        this.router.navigate(['/home']);
      },
      error: (err: any) => {
        if (err.status === 401 || err.status === 403) {
          this.loginError = 'Nome de usuário ou senha inválidos.';
        } else {
          this.loginError = 'Ocorreu um erro na conexão. Tente novamente.';
        }
      },
    });
  }


}



