import { Component, inject } from '@angular/core';
import { MessageService } from './message-service';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [AsyncPipe],
  template: `
    @let message= message$ | async;    
    <p>{{ message }}</p>
  `,
  styleUrl: './app.scss'
})
export class App {
  message$ = inject(MessageService)
    .getMessage();
}
