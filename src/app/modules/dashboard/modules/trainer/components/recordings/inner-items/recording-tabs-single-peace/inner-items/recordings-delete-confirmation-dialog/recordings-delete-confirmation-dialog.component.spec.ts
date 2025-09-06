import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecordingsDeleteConfirmationDialogComponent } from './recordings-delete-confirmation-dialog.component';

describe('RecordingsDeleteConfirmationDialogComponent', () => {
  let component: RecordingsDeleteConfirmationDialogComponent;
  let fixture: ComponentFixture<RecordingsDeleteConfirmationDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecordingsDeleteConfirmationDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecordingsDeleteConfirmationDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
