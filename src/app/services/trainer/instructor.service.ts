import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { RequestInstructorDTO } from '../../dto/request-instructor-dto';

@Injectable({
  providedIn: 'root'
})
export class InstructorService {
  private baseUrl = environment.baseUrl + 'instructors';

  constructor(private http: HttpClient) {}

  // Get all instructors with search text, pagination
  public getAllInstructors(searchText: string, page: number, size: number): Observable<any> {
    const params = new HttpParams()
      .set('searchText', searchText)
      .set('page', page)
      .set('size', size);
    return this.http.get(`${this.baseUrl}`, { params });
  }

  // Get instructor by ID
  public getInstructorById(instructorId: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/${instructorId}`);
  }

  public getInstructorByUserId(userId: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/by-user-id/${userId}`);
  }

  // Create new instructor
  public createInstructor(dto: RequestInstructorDTO): Observable<any> {
    return this.http.post(`${this.baseUrl}`, dto);
  }

  // Update instructor by ID
  public updateInstructor(instructorId: string, dto: RequestInstructorDTO): Observable<any> {
    return this.http.put(`${this.baseUrl}/${instructorId}`, dto);
  }

  // Delete instructor by ID
  public deleteInstructor(instructorId: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${instructorId}`);
  }

  // Change instructor status
  public changeInstructorStatus(instructorId: string): Observable<any> {
    return this.http.patch(`${this.baseUrl}/change-status/${instructorId}`, null);
  }

  // Assign or remove user role
  public changeUserRoleOfInstructor(roleId: string, userId: string, active: boolean): Observable<any> {
    const params = new HttpParams()
      .set('roleId', roleId)
      .set('userId', userId)
      .set('active', active);
    return this.http.post(`${this.baseUrl}/role/assign`, null, { params });
  }
}
