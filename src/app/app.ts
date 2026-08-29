import { Component, computed, signal } from '@angular/core';
import { of } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-root',
  template: `
    @let nextId = id() + 1;
    <div>{{selected()?.name}}</div>
    <button (click)=next(nextId)>Next</button>
  `,
  styleUrl: './app.scss'
})
export class App {
  items = toSignal(of([{ id: 1, name: 'one' }, { id: 2, name: 'two' }, { id: 3, name: 'three' }, { id: 4, name: 'four' }]));
  id = signal<number>(1);
  next(id: number) {
    if (id <= 4) this.id.set(id);
    else this.id.set(1);
  }

  selected = computed(() => {
    const items = this.items() || [];
    return items.find((item) => {
      return item.id === this.id();
    })
  })
}
