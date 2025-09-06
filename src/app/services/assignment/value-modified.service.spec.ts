import { TestBed } from '@angular/core/testing';

import { ValueModifiedService } from './value-modified.service';

describe('ValueModifiedService', () => {
  let service: ValueModifiedService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ValueModifiedService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
