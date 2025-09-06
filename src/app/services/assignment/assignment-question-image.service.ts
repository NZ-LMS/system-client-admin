import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AssignmentQuestionImageService {
  private baseUrl = environment.baseUrl + 'assignment-questions-image';

  constructor(private http: HttpClient) {}

  // Upload a new question image
  public uploadImage(image: File, questionId: string): Observable<any> {
    const formData = new FormData();
    formData.append('image', image);
    formData.append('questionId', questionId);

    return this.http.post(this.baseUrl, formData);
  }

  // Update existing question image
  public updateImage(image: File, imageId: string): Observable<any> {
    const formData = new FormData();
    formData.append('image', image);
    formData.append('imageId', imageId);

    return this.http.put(this.baseUrl, formData);
  }
}
