import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Observable, Subject } from 'rxjs';
import * as Stomp from 'webstomp-client';
import SockJS from 'sockjs-client';
import {environment} from "../../../../environments/environment.development";

@Injectable({
  providedIn: 'root'
})
export class WebSocketService {

  courseServiceUrl = environment.courseServiceUrl;

  private stompClient!: Stomp.Client;
  private progressSubject = new Subject<number>();

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  connect() {
    if (isPlatformBrowser(this.platformId)) {
      const socket = new SockJS(this.courseServiceUrl+'upload-progress');
      this.stompClient = Stomp.over(socket);

      // Set up the client, including th    e connection headers if necessary
      this.stompClient.connect({}, (frame) => {
        this.stompClient.subscribe('/topic/progress', (message) => {
          const progress = JSON.parse(message.body) as number;
          this.progressSubject.next(progress);
        });
      }, (error) => {
       /* console.error('Broker reported error: ' + error.headers['message']);
        console.error('Additional details: ' + error.body);*/
      });
    }
  }

  disconnect() {
    if (isPlatformBrowser(this.platformId) && this.stompClient) {
      this.stompClient.disconnect();
    }
  }

  getProgressUpdates(): Observable<number> {
    return this.progressSubject.asObservable();
  }
}
