import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CourseAccessComponent } from './course-access.component';

describe('CourseAccessComponent', () => {
  let component: CourseAccessComponent;
  let fixture: ComponentFixture<CourseAccessComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CourseAccessComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CourseAccessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
