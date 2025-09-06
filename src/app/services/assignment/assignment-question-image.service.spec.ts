import { TestBed } from '@angular/core/testing';

import { AssignmentQuestionImageService } from './assignment-question-image.service';

describe('AssignmentQuestionImageService', () => {
  let service: AssignmentQuestionImageService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AssignmentQuestionImageService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
