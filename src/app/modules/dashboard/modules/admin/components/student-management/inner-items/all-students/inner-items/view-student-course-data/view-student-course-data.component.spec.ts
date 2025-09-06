import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewStudentCourseDataComponent } from './view-student-course-data.component';

describe('ViewStudentCourseDataComponent', () => {
  let component: ViewStudentCourseDataComponent;
  let fixture: ComponentFixture<ViewStudentCourseDataComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewStudentCourseDataComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewStudentCourseDataComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
