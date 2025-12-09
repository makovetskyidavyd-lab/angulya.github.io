import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <h1>Лабораторна робота №3</h1>
    <nav>
      <a routerLink="/" style="margin: 10px">Головна</a>
      <a routerLink="/news" style="margin: 10px">Новини</a>
      <a routerLink="/profile" style="margin: 10px">Профіль</a>
      <a routerLink="/login" style="margin: 10px">Вхід</a>
    </nav>
    <hr>
    <router-outlet></router-outlet>
  `
})
export class AppComponent {}