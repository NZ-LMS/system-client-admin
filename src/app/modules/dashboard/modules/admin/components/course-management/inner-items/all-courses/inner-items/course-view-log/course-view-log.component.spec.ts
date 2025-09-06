import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CourseViewLogComponent } from './course-view-log.component';

describe('TrainerViewLogComponent', () => {
  let component: CourseViewLogComponent;
  let fixture: ComponentFixture<CourseViewLogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CourseViewLogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CourseViewLogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
