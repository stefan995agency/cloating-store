import { Injectable } from '@angular/core';
import {BehaviorSubject, tap} from 'rxjs';
import {HttpClient} from '@angular/common/http';


export interface AuthResponse {
  token:   string;
  role:    string;
  username:string;
}


@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'http://localhost:8080/api/auth';
  private jwtKey = 'jwt';
  private roleKey = 'role';

  isLoggedIn$ = new BehaviorSubject<boolean>(!!localStorage.getItem(this.jwtKey));
  constructor(private http: HttpClient) { }

  login(email: string, password: string) {
    return this.http
      .post<AuthResponse>(`${this.apiUrl}/login`, { email, password })
      .pipe(
        tap(res => {
          localStorage.setItem(this.jwtKey, res.token);
          localStorage.setItem(this.roleKey, res.role);
          this.isLoggedIn$.next(true);
        })
      );
  }
  getRole(): string | null {
    return localStorage.getItem(this.roleKey);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem(this.jwtKey);
  }

  getUser(): { username: string; email: string; role: string } | null {
    const token = this.token;
    if (!token) return null;
    return {
      username: localStorage.getItem('user') || '',
      email: '',
      role: this.getRole() || ''
    };
  }

  logout() {
    localStorage.removeItem(this.jwtKey);
    localStorage.removeItem(this.roleKey);
    this.isLoggedIn$.next(false);
  }

  get token(): string | null {
    return localStorage.getItem(this.jwtKey);
  }

  get role(): string | null {
    return localStorage.getItem(this.roleKey);
  }
  register(data: any) {
    return this.http.post('http://localhost:8080/api/users/register', data);
  }
}

