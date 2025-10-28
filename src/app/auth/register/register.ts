import {Component, inject, OnInit} from '@angular/core';
import {CommonModule} from "@angular/common";
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {Router, RouterLink} from "@angular/router";
import {UserService} from "../../core/services/user";
import {AuthService} from "../../core/services/auth";
import {RegisterRequest} from "../../core/models/user.model";

@Component({
  selector: 'app-register',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.scss'
})
export class RegisterComponent implements OnInit {

  private fb = inject(FormBuilder);
  private userService = inject(UserService);
  private authService = inject(AuthService);

  // ✅ CORREÇÃO: Tornar router público para acesso no template
  router = inject(Router);

  registerForm!: FormGroup;
  isLoading = false;
  errorMessage: string | null = null;
  successMessage: string | null = null;
  isUserAdmin = false;

  ngOnInit(): void {
    this.isUserAdmin = this.authService.isAdmin();
    this.initializeForm();
  }

  private initializeForm(): void {
    this.registerForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]],
      role: ['USER']
    }, { validators: this.passwordMatchValidator });
  }

  private passwordMatchValidator(form: FormGroup) {
    const password = form.get('password')?.value;
    const confirmPassword = form.get('confirmPassword')?.value;

    if (password !== confirmPassword) {
      form.get('confirmPassword')?.setErrors({ passwordMismatch: true });
      return { passwordMismatch: true };
    }

    return null;
  }

  // ✅ CORREÇÃO: Método público para navegação
  goBackToDashboard(): void {
    this.router.navigate(['/dashboard']);
  }

  onSubmit(): void {
    this.errorMessage = null;
    this.successMessage = null;

    if (this.registerForm.invalid) {
      this.markAllFieldsAsTouched();
      return;
    }

    this.isLoading = true;

    const formValue = this.registerForm.value;
    const registerData: RegisterRequest = {
      username: formValue.username,
      password: formValue.password,
      role: formValue.role
    };

    this.userService.register(registerData).subscribe({
      next: (response) => {
        this.isLoading = false;
        this.successMessage = `Usuário ${response.username} criado com sucesso!`;
        this.registerForm.reset({ role: 'USER' });

        if (!this.isUserAdmin) {
          setTimeout(() => {
            this.router.navigate(['/login']);
          }, 2000);
        }
      },
      error: (err) => {
        this.isLoading = false;
        console.error('Erro no cadastro:', err);

        if (err.status === 400) {
          this.errorMessage = 'Dados inválidos. Verifique as informações.';
        } else if (err.status === 409) {
          this.errorMessage = 'Nome de usuário já existe.';
        } else {
          this.errorMessage = 'Erro ao criar usuário. Tente novamente.';
        }
      }
    });
  }

  private markAllFieldsAsTouched(): void {
    Object.keys(this.registerForm.controls).forEach(key => {
      this.registerForm.get(key)?.markAsTouched();
    });
  }

  get username() { return this.registerForm.get('username'); }
  get password() { return this.registerForm.get('password'); }
  get confirmPassword() { return this.registerForm.get('confirmPassword'); }
  get role() { return this.registerForm.get('role'); }
}
