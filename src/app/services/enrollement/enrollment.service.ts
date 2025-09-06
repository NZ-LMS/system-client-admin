import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class EnrollmentService {
  private baseUrl = environment.baseUrl + 'enrollment';

  constructor(private http: HttpClient) {}

  // Create enrollment
  public createEnrollment(studentId: string, intakeId: string): Observable<any> {
    const params = new HttpParams()
      .set('studentId', studentId)
      .set('intakeId', intakeId);

    return this.http.post(`${this.baseUrl}`, null, { params });
  }

  // Get all enrollments (paginated)
  public getAllEnrollments(page: number = 0, size: number = 1): Observable<any> {
    const params = new HttpParams()
      .set('page', page)
      .set('size', size);

    return this.http.get(`${this.baseUrl}/all`, { params });
  }

  // Verify enrollment eligibility
  public verifyEligibility(intakeId: string, studentId: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/verify-eligibility/${intakeId}/${studentId}`);
  }

  // Change active status of an enrollment
  public changeActiveStatus(enrollmentId: string): Observable<any> {
    return this.http.patch(`${this.baseUrl}/${enrollmentId}`, null);
  }

  // Change course access status for a specific student and intake
  public changeCourseAccessStatus(studentId: string, intakeId: string): Observable<any> {
    const params = new HttpParams()
      .set('studentId', studentId)
      .set('intakeId', intakeId);

    return this.http.patch(`${this.baseUrl}/change-course-access`, null, { params });
  }

  // Change course access status for all non-paid students
  public changeAllCourseAccessStatus(access: boolean): Observable<any> {
    const params = new HttpParams().set('access', access.toString());

    return this.http.patch(`${this.baseUrl}/change-all-course-access`, null, { params });
  }
}
