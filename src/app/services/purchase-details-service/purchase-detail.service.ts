import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PurchaseDetailService {
  private baseUrl = environment.baseUrl + 'purchase-details';

  constructor(private http: HttpClient) {}

  // Get purchase details by student ID
  public getPurchaseDetailsByStudentId(studentId: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/${studentId}`);
  }

  // Get all pending slip-verification data with search and pagination
  public getAllPendingSlipVerifiedData(searchText: string, page: number, size: number): Observable<any> {
    const params = new HttpParams()
      .set('searchText', searchText)
      .set('page', page)
      .set('size', size);

    return this.http.get(`${this.baseUrl}/pending-verification`, { params });
  }
}
