import { Component, signal } from '@angular/core';
import { Child } from './child/child';

@Component({
  selector: 'app-root',
  imports: [Child],
  template: `
    <app-child [child]=child/>
    <button 
      (click)="changeDetails()">Happy Birthday!</button>
  `,
  styleUrl: './app.scss'
})
export class App {
  child = {
    name: 'Henry',
    age: 1,
  };

  changeDetails() {
    this.child = {
      ...this.child,
      age: this.child.age + 1
    };
  }
}
