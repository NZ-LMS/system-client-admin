import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { RequestIntakeInstalmentDTO } from '../../dto/request-intake-instalment-dto';

@Injectable({
  providedIn: 'root'
})
export class IntakeInstallmentService {
  private baseUrl = environment.baseUrl + 'intake-installments';

  constructor(private http: HttpClient) {}

  // Create new installments for an intake
  public createInstallments(intakeId: string, dto: RequestIntakeInstalmentDTO[]): Observable<any> {
    return this.http.post(`${this.baseUrl}/${intakeId}`, dto);
  }

  // Update installments for an intake
  public updateInstallments(intakeId: string, dto: RequestIntakeInstalmentDTO[]): Observable<any> {
    return this.http.put(`${this.baseUrl}/${intakeId}`, dto);
  }

  // Delete installment by ID
  public deleteInstallment(installmentId: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${installmentId}`);
  }

  // Change status of a specific installment
  public changeInstallmentStatus(installmentId: string): Observable<any> {
    return this.http.patch(`${this.baseUrl}/change-status/${installmentId}`, null);
  }

  // Get a specific installment by ID
  public getInstallmentById(installmentId: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/${installmentId}`);
  }

  // Get all installments by intake ID
  public getInstallmentsByIntake(intakeId: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/by-intake/${intakeId}`);
  }
}
