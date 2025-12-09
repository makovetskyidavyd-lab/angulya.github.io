import { Component } from '@angular/core';
import { AuthService } from './auth.service';

@Component({
  selector: 'app-profile',
  template: `
    <h2>Мій Профіль</h2>
    <p>Секретна інформація доступна!</p>
    <button (click)="auth.logout()">Вийти</button>
  `
})
export class ProfileComponent {
  constructor(public auth: AuthService) {}
}