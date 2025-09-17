import { CanActivate, Router } from '@angular/router';
import { Injectable } from '@angular/core';
import { AuthService} from './auth/auth.service';

@Injectable({ providedIn: 'root' })
export class AdminGuard implements CanActivate {
  constructor(private auth: AuthService, private router: Router) {}

  canActivate(): boolean {
    if (this.auth.getRole() === 'ADMIN') {
      return true;
    }
    this.router.navigate(['/']);
    return false;
  }
}
