import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';


@Injectable({
  providedIn: 'root'
})
export class PaymentService {

  private baseUrl = environment.baseUrl + 'payments';

  constructor(private http: HttpClient) {}

  // Verify payment slip by payment ID
  public verifyPayment(paymentId: string): Observable<any> {
    const params = new HttpParams().set('paymentId', paymentId);
    return this.http.post(`${this.baseUrl}/verify-payment`, null, { params });
  }
}
