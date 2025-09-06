import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { RequestSuccessStoryDTO } from '../../dto/request-success-story-dto';


@Injectable({
  providedIn: 'root'
})
export class SuccessStoryService {
  private baseUrl = environment.baseUrl + 'success-stories';

  constructor(private http: HttpClient) {}

// // Create new success story
//   public createSuccessStory(dto: RequestSuccessStoryDTO): Observable<any> {
//     return this.http.post(`${this.baseUrl}`, dto);
//   }
//
//   // Update success story by user ID
//   public updateSuccessStory(userId: string, dto: RequestSuccessStoryDTO): Observable<any> {
//     return this.http.put(`${this.baseUrl}/${userId}`, dto);
//   }

  // Delete success story by user ID
  public deleteSuccessStory(userId: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${userId}`);
  }

  // Change success story status
  public changeSuccessStoryStatus(status: string, storyId: string): Observable<any> {
    const params = new HttpParams()
      .set('status', status)
      .set('storyId', storyId);
    return this.http.patch(`${this.baseUrl}/change-status`, null, { params });
  }

  // Get success story by user ID
  public getSuccessStoryByUserId(userId: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/${userId}`);
  }

  // Get all success stories with search and pagination
  public getAllSuccessStories(searchText: string, page: number, size: number): Observable<any> {
    const params = new HttpParams()
      .set('searchText', searchText)
      .set('page', page)
      .set('size', size);
    return this.http.get(`${this.baseUrl}`, { params });
  }

// Get pending success stories with search and pagination
  public getPendingSuccessStories(searchText: string, page: number, size: number): Observable<any> {
    const params = new HttpParams()
      .set('searchText', searchText)
      .set('page', page)
      .set('size', size);
    return this.http.get(`${this.baseUrl}/pending/list`, { params });
  }
}
