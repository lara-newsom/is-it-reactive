import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <div>Welcome to the app, {{name}}!</div>
  `,
  styleUrl: './app.scss'
})
export class App {
  name = signal<string>('George');
}
