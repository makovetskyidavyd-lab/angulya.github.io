import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  constructor(private router: Router) {}

  login(username: string, pass: string): boolean {
    if (username === 'Admin' && pass === '12345') {
      localStorage.setItem('isAuthenticated', 'true');
      this.router.navigate(['/profile']);
      return true;
    } else {
      return false;
    }
  }

  logout() {
    localStorage.removeItem('isAuthenticated');
    this.router.navigate(['/login']);
  }

  isAuthenticated(): boolean {
    return localStorage.getItem('isAuthenticated') === 'true';
  }
}