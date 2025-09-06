import { TestBed } from '@angular/core/testing';

import { CheckUnseenMailsService } from './check-unseen-mails.service';

describe('CheckUnseenMailsService', () => {
  let service: CheckUnseenMailsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CheckUnseenMailsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
