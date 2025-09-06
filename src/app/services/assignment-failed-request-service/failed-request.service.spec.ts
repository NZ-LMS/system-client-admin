import { TestBed } from '@angular/core/testing';

import { FailedRequestService } from './failed-request.service';

describe('FailedRequestService', () => {
  let service: FailedRequestService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FailedRequestService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
