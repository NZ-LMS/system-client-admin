import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CourseDeleteConfirmationDialogComponent } from './course-delete-confirmation-dialog.component';

describe('RecordingsDeleteConfirmationDialogComponent', () => {
  let component: CourseDeleteConfirmationDialogComponent;
  let fixture: ComponentFixture<CourseDeleteConfirmationDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CourseDeleteConfirmationDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CourseDeleteConfirmationDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
