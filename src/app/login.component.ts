import { Component } from '@angular/core';
import { AuthService } from './auth.service';

@Component({
  selector: 'app-login',
  template: `
    <h2>Вхід</h2>
    <div *ngIf="message" style="color: red">{{ message }}</div>
    <input type="text" [(ngModel)]="username" placeholder="Логін (Admin)">
    <br><br>
    <input type="password" [(ngModel)]="password" placeholder="Пароль (12345)">
    <br><br>
    <button (click)="login()">Увійти</button>
  `
})
export class LoginComponent {
  username = '';
  password = '';
  message = '';

  constructor(private auth: AuthService) {}

  login() {
    if (!this.auth.login(this.username, this.password)) {
      this.message = 'Ім\'я користувача або пароль введені не вірно';
    }
  }
}