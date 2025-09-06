// value-modified.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ValueModifiedService {
  private valueModifiedSubject = new BehaviorSubject<boolean>(false);
  private mediaValueModifiedSubject = new BehaviorSubject<boolean>(false);

  // Observable for components to subscribe to
  valueModified$ = this.valueModifiedSubject.asObservable();
  mediaValueModified$ = this.mediaValueModifiedSubject.asObservable();

  // Set the flag to true or false
  setValueModified(value: boolean): void {
    this.valueModifiedSubject.next(value);
  }
  setMediaValueModified(value: boolean): void {
    this.mediaValueModifiedSubject.next(value);
  }

  // Get the current value synchronously (optional)
  getCurrentValue(): boolean {
    return this.valueModifiedSubject.getValue();
  }

  getMediaCurrentValue(): boolean {
    return this.mediaValueModifiedSubject.getValue();
  }
}
