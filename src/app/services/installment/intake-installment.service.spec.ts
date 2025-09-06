import { TestBed } from '@angular/core/testing';

import { IntakeInstallmentService } from './intake-installment.service';

describe('IntakeInstallmentService', () => {
  let service: IntakeInstallmentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(IntakeInstallmentService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
