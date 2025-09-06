import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CourseContentTypeService {
  private baseUrl = `${environment.baseUrl}course-content-types`;

  constructor(private http: HttpClient) {}

  // Get all course content types
  public getAllCourseContentTypes(): Observable<any> {
    return this.http.get(`${this.baseUrl}`);
  }
}
