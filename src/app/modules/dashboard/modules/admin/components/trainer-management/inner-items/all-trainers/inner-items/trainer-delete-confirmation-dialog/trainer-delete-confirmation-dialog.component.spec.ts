import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrainerDeleteConfirmationDialogComponent } from './trainer-delete-confirmation-dialog.component';

describe('RecordingsDeleteConfirmationDialogComponent', () => {
  let component: TrainerDeleteConfirmationDialogComponent;
  let fixture: ComponentFixture<TrainerDeleteConfirmationDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrainerDeleteConfirmationDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrainerDeleteConfirmationDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
