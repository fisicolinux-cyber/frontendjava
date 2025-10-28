import { Routes } from '@angular/router';
import {Login} from "./auth/login/login";
import {Home} from "./home/home";
import {authGuard} from "./auth-guard";
import {Dashboard} from "./dashboard/dashboard";
import {UserList} from "./user-list/user-list";
import {RegisterComponent} from "./auth/register/register";
import {MemberListComponent} from "./features/member-list/member-list";
import {MemberFormComponent} from "./member-form/member-form";

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },

    // Rotas públicas
    { path: 'login', component: Login },
    { path: 'register', component: RegisterComponent },

    // Rotas protegidas
    {
        path: 'home',
        component: Home,
        canActivate: [authGuard],
    },
    {
        path: 'dashboard',
        component: Dashboard,
        canActivate: [authGuard],
    },
    {
        path: 'users',
        component: UserList,
        canActivate: [authGuard],
        data: { roles: ['ADMIN'] },
    },

    // ✅ NOVAS ROTAS: Gerenciamento de Membros (somente ADMIN)
    {
        path: 'members',
        component: MemberListComponent,
        canActivate: [authGuard],
        data: { roles: ['ADMIN'] },
    },
    {
        path: 'members/create',
        component: MemberFormComponent,
        canActivate: [authGuard],
        data: { roles: ['ADMIN'] },
    },
    {
        path: 'members/edit/:id',
        component: MemberFormComponent,
        canActivate: [authGuard],
        data: { roles: ['ADMIN'] },
    },

    // Rota fallback
    { path: '**', redirectTo: 'login' },
];



