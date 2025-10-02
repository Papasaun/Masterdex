import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface User {
    nombre: string;
    apellido: string;
    email: string;
    password: string;
}

const LS_USER_KEY = 'demo_user';
const LS_SESSION_KEY = 'demo_session';

@Injectable({ providedIn: 'root' })
export class AuthService {
    private _isLoggedIn$ = new BehaviorSubject<boolean>(this.getSession());
    isLoggedIn$ = this._isLoggedIn$.asObservable();

    private getSession(): boolean {
        return localStorage.getItem(LS_SESSION_KEY) === 'true';
    }

    getCurrentUser(): User | null {
        const raw = localStorage.getItem(LS_USER_KEY);
        return raw ? JSON.parse(raw) as User : null;
    }

    register(user: User): { ok: boolean; message?: string } {
        // Validación simple: email único
        const existing = this.getCurrentUser();
        if (existing && existing.email === user.email) {
            return { ok: false, message: 'El correo ya está registrado.' };
        }
        localStorage.setItem(LS_USER_KEY, JSON.stringify(user));
        return { ok: true };
    }

    login(email: string, password: string): boolean {
        const user = this.getCurrentUser();
        if (user && user.email === email && user.password === password) {
            localStorage.setItem(LS_SESSION_KEY, 'true');
            this._isLoggedIn$.next(true);
            return true;
        }
        return false;
    }

    logout(): void {
        localStorage.setItem(LS_SESSION_KEY, 'false');
        this._isLoggedIn$.next(false);
    }
}
