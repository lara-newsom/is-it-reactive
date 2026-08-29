import { ChangeDetectorRef, Component, inject } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <p>The count is: {{ count }}</p>
  `,
  styleUrl: './app.scss'
})
export class App {
  count = 0;
  cd = inject(ChangeDetectorRef);
  interval = setInterval(() => {
    this.count++;
    this.cd.markForCheck();
  }, 1000);

}
