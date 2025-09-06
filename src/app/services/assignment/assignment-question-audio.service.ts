import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AssignmentQuestionAudioService {
  private baseUrl = environment.baseUrl + 'assignment-questions-audio';

  constructor(private http: HttpClient) {}

  // Upload a new question audio file
  public uploadAudio(audio: File, questionId: string): Observable<any> {
    const formData = new FormData();
    formData.append('audio', audio);
    formData.append('questionId', questionId);

    return this.http.post(this.baseUrl, formData);
  }

  // Update existing question audio file
  public updateAudio(audio: File, audioId: string): Observable<any> {
    const formData = new FormData();
    formData.append('audio', audio);
    formData.append('audioId', audioId);

    return this.http.put(this.baseUrl, formData);
  }
}
