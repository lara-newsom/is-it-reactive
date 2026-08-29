import { Component, signal } from '@angular/core';
import { map, of, switchMap } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { toObservable } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-root',
  imports: [AsyncPipe],
  template: `
    @let nextId = id() + 1;
    <div>{{(selected$ | async)?.name}}</div>
    <button (click)=next(nextId)>Next</button>
  `,
  styleUrl: './app.scss'
})
export class App {
  items$ = of([{id: 1, name: 'one'}, {id: 2, name: 'two'}, {id: 3, name: 'three'}, {id: 4, name: 'four'}]);
  id = signal<number>(1);
  next(id: number){
    if(id <= 4) this.id.set(id);
    else this.id.set(1);
  }

  selected$ = toObservable(this.id).pipe(
    switchMap((id) => this.items$.pipe(
      map((items) => {
        return items.find((item) => {
          return item.id === id;
        })
      })
  )));

}
