import { TestBed } from '@angular/core/testing';

import { IntakeStudentService } from './intake-student.service';

describe('IntakeStudentService', () => {
  let service: IntakeStudentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(IntakeStudentService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
