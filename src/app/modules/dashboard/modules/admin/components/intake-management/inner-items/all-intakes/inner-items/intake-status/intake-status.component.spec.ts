import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IntakeStatusComponent } from './intake-status.component';

describe('IntakeStatusComponent', () => {
  let component: IntakeStatusComponent;
  let fixture: ComponentFixture<IntakeStatusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IntakeStatusComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IntakeStatusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
