import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';


@Injectable({
  providedIn: 'root'
})
export class GetInTouchService {
  private baseUrl = environment.baseUrl + 'get-in-touch';

  constructor(private http: HttpClient) {}

  // Delete message by ID
  public deleteMessage(messageId: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${messageId}`);
  }

  // Change message status
  public changeMessageStatus(messageId: string, status: string): Observable<any> {
    const params = new HttpParams()
      .set('messageId', messageId)
      .set('status', status);
    return this.http.patch(`${this.baseUrl}/change-status`, null, { params });
  }

  // Get total message count
  public getTotalMessageCount(): Observable<any> {
    return this.http.get(`${this.baseUrl}/count/total`);
  }

  // Get unseen message count
  public getUnseenMessageCount(): Observable<any> {
    return this.http.get(`${this.baseUrl}/count/unseen`);
  }

  // Get unseen messages with search and pagination
  public getUnseenMessages(searchText: string, page: number, size: number): Observable<any> {
    const params = new HttpParams()
      .set('searchText', searchText)
      .set('page', page)
      .set('size', size);
    return this.http.get(`${this.baseUrl}/unseen`, { params });
  }

  // Get seen messages with search and pagination
  public getSeenMessages(searchText: string, page: number, size: number): Observable<any> {
    const params = new HttpParams()
      .set('searchText', searchText)
      .set('page', page)
      .set('size', size);
    return this.http.get(`${this.baseUrl}/seen`, { params });
  }

  // Get all messages (optionally by userId) with pagination
  public getAllMessages(userId: string, page: number, size: number): Observable<any> {
    const params = new HttpParams()
      .set('userId', userId)
      .set('page', page)
      .set('size', size);
    return this.http.get(`${this.baseUrl}`, { params });
  }
}
