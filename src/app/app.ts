import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <div>Welcome, {{name()}}!</div>
    <button (click)=change()>Change</button>
  `,
  styleUrl: './app.scss'
})
export class App {
  name = signal<string>('George');
  change() {this.name.set('Georgina')};
}
