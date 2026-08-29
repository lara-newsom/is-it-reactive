import { Component, signal, effect, computed } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <div>Welcome, {{fullName()}}!</div>
    <button (click)=change()>Change</button>
  `,
  styleUrl: './app.scss'
})
export class App {
  firstName = 'George';
  lastName = 'Johnson';
  fullName = computed(() => {
    return `${this.firstName} ${this.lastName}`;
  });
  change() {this.firstName = 'Georgina'};
}
