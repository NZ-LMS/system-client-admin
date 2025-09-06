import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecordingsCreateDialogComponent } from './recordings-create-dialog.component';

describe('RecordingsCreateDialogComponent', () => {
  let component: RecordingsCreateDialogComponent;
  let fixture: ComponentFixture<RecordingsCreateDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecordingsCreateDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecordingsCreateDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
