import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CourseToolBarComponent } from './course-tool-bar.component';

describe('TrainerToolBarComponent', () => {
  let component: CourseToolBarComponent;
  let fixture: ComponentFixture<CourseToolBarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CourseToolBarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CourseToolBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
