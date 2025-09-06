import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateLessonsComponent } from './update-lessons.component';

describe('UpdateLessonsComponent', () => {
  let component: UpdateLessonsComponent;
  let fixture: ComponentFixture<UpdateLessonsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateLessonsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateLessonsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
