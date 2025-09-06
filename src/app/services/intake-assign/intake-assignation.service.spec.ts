import { TestBed } from '@angular/core/testing';

import { IntakeAssignationService } from './intake-assignation.service';

describe('IntakeAssignationService', () => {
  let service: IntakeAssignationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(IntakeAssignationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
