import { TestBed } from '@angular/core/testing';

import { CourseStageLessonsService } from './course-stage-lessons.service';

describe('CourseStageLessonsService', () => {
  let service: CourseStageLessonsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CourseStageLessonsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
