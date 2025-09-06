import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecordingTabsSinglePeaceComponent } from './recording-tabs-single-peace.component';

describe('RecordingTabsSinglePeaceComponent', () => {
  let component: RecordingTabsSinglePeaceComponent;
  let fixture: ComponentFixture<RecordingTabsSinglePeaceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecordingTabsSinglePeaceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecordingTabsSinglePeaceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
