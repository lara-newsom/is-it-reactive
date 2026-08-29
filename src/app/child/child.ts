import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-child',
  styleUrl: './child.scss',
  templateUrl: './child.html',
})
export class Child {
  child = input.required<{
    name: string,
    age: number,
  }>();
}
