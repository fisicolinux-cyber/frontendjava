// src/app/core/models/auth.model.ts

export interface LoginRequest {
    username: string;
    password: string;
}
export interface AuthResponse {
    token: string;
    user: {
        id: number;
        username: string;
        role: 'USER' | 'ADMIN';
    };
}







