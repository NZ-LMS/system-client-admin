import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecordingTabsComponent } from './recording-tabs.component';

describe('RecordingTabsComponent', () => {
  let component: RecordingTabsComponent;
  let fixture: ComponentFixture<RecordingTabsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecordingTabsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecordingTabsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
