import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentCourseStatusComponent } from './student-course-status.component';

describe('StudentCourseStatusComponent', () => {
  let component: StudentCourseStatusComponent;
  let fixture: ComponentFixture<StudentCourseStatusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentCourseStatusComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudentCourseStatusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
