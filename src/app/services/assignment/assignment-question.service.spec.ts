import { TestBed } from '@angular/core/testing';

import { AssignmentQuestionService } from './assignment-question.service';

describe('AssignmentQuestionService', () => {
  let service: AssignmentQuestionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AssignmentQuestionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
