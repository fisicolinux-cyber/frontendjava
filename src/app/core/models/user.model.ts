export type Role = 'USER' | 'ADMIN';

export interface UserProfile {
    id: number;
    username: string;
    role: Role;
}

export class User {
    constructor(
        public id: number,
        public username: string,
        public role: Role
    ) {}
}

export interface RegisterRequest {
    username: string;
    password: string;
    role: Role;
}

export interface RegisterResponse {
    id: number;
    username: string;
    role: Role;
}