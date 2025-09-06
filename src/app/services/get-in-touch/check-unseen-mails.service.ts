import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class CheckUnseenMailsService  {
  private triggerSubject = new Subject<void>();

  trigger$ = this.triggerSubject.asObservable();

  triggerEvent() {
    this.triggerSubject.next();
  }
}
