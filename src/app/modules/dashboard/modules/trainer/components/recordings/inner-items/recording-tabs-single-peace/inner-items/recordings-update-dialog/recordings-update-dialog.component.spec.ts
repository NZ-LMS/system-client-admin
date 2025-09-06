import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecordingsUpdateDialogComponent } from './recordings-update-dialog.component';

describe('RecordingsUpdateDialogComponent', () => {
  let component: RecordingsUpdateDialogComponent;
  let fixture: ComponentFixture<RecordingsUpdateDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecordingsUpdateDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecordingsUpdateDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
