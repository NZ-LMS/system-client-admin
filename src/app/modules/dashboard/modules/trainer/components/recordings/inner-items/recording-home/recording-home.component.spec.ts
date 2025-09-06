import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecordingHomeComponent } from './recording-home.component';

describe('RecordingHomeComponent', () => {
  let component: RecordingHomeComponent;
  let fixture: ComponentFixture<RecordingHomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecordingHomeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecordingHomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
