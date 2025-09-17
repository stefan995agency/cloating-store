import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../auth/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile-card.component.html',
  styleUrls: ['./profile-card.component.css']
})
export class ProfileCardComponent {
  showDropdown = false;
  user: any;

  constructor(public auth: AuthService, private router: Router) {
    this.user = this.auth.getUser();
  }

  toggleDropdown() {
    this.showDropdown = !this.showDropdown;
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/']);
    this.showDropdown = false;
  }

  goToLogin() {
    this.router.navigate(['/login']);
    this.showDropdown = false;
  }

  editProfile() {
    this.router.navigate(['/profile/edit']);
    this.showDropdown = false;
  }

  viewHistory() {
    this.router.navigate(['/profile/history']);
    this.showDropdown = false;
  }
}
