import { TestBed } from '@angular/core/testing';

import { CourseContentTypeService } from './course-content-type.service';

describe('CourseContentTypeService', () => {
  let service: CourseContentTypeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CourseContentTypeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
