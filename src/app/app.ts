import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <p>The count is: {{ count }}</p>
  `,
  styleUrl: './app.scss'
})
export class App {
  count = 0;
  interval = setInterval(() => {
    this.count++;

  }, 1000);

}
