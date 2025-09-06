import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecordingContextComponent } from './recording-context.component';

describe('RecordingContextComponent', () => {
  let component: RecordingContextComponent;
  let fixture: ComponentFixture<RecordingContextComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecordingContextComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecordingContextComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
