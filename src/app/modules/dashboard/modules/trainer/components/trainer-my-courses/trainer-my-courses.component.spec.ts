import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrainerMyCoursesComponent } from './trainer-my-courses.component';

describe('TrainerMyCoursesComponent', () => {
  let component: TrainerMyCoursesComponent;
  let fixture: ComponentFixture<TrainerMyCoursesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrainerMyCoursesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrainerMyCoursesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
