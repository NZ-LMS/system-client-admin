import { TestBed } from '@angular/core/testing';

import { CourseStageService } from './course-stage.service';

describe('CourseStageService', () => {
  let service: CourseStageService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CourseStageService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
