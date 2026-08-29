import { Injectable } from "@angular/core";
import { of } from "rxjs";

@Injectable({
    providedIn: 'root'
})
export class MessageService {
    getMessage() {
        return of('The async pipe retains reactivity in OnPush!')
    }
}