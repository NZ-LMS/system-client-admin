import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { RequestFAQDTO} from '../../dto/request-faqdto';

@Injectable({
  providedIn: 'root'
})
export class FAQService {
  private baseUrl = environment.baseUrl + 'faqs';

  constructor(private http: HttpClient) {}

  // Get all FAQs with search text and pagination
  public getAllFAQs(searchText: string, page: number, size: number): Observable<any> {
    const params = new HttpParams()
      .set('searchText', searchText)
      .set('page', page)
      .set('size', size);
    return this.http.get(`${this.baseUrl}`, { params });
  }

  // Get FAQ by ID
  public getFAQById(faqId: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/${faqId}`);
  }

  // Create a new FAQ
  public createFAQ(dto: RequestFAQDTO): Observable<any> {
    return this.http.post(`${this.baseUrl}`, dto);
  }

  // Update an existing FAQ
  public updateFAQ(faqId: string, dto: RequestFAQDTO): Observable<any> {
    return this.http.put(`${this.baseUrl}/${faqId}`, dto);
  }

  // Delete FAQ by ID
  public deleteFAQ(faqId: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${faqId}`);
  }

  // Change status of FAQ
  public changeFAQStatus(faqId: string): Observable<any> {
    return this.http.patch(`${this.baseUrl}/change-status/${faqId}`, null);
  }
}
