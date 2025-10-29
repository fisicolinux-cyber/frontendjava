import { CanActivateFn, Router } from '@angular/router';
import { inject } from "@angular/core";
import { map, take, catchError, of } from "rxjs";
import { AuthService } from './core/services/auth';
import { UserService } from './core/services/user';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const userService = inject(UserService);
  const router = inject(Router);

  if (!authService.isAuthenticated()) {
    router.navigate(['/login']);
    return false;
  }

  const allowedRoles = route.data?.['roles'];
  if (!allowedRoles || allowedRoles.length === 0) {
    return true;
  }

  return userService.getMyProfile().pipe(
    take(1),
    map(profile => {
      if (allowedRoles.includes(profile.role)) {
        return true;
      } else {
        router.navigate(['/home']);
        return false;
      }
    }),
    catchError((error) => {
      console.error('Erro na verificação de perfil:', error);
      authService.logout();
      router.navigate(['/login']);
      return of(false);
    })
  );
};
