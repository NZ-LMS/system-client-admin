import { TestBed } from '@angular/core/testing';

import { AssignmentQuestionAudioService } from './assignment-question-audio.service';

describe('AssignmentQuestionAudioService', () => {
  let service: AssignmentQuestionAudioService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AssignmentQuestionAudioService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
