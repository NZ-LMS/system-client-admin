import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IntakeManagementComponent } from './intake-management.component';

describe('IntakeManagementComponent', () => {
  let component: IntakeManagementComponent;
  let fixture: ComponentFixture<IntakeManagementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IntakeManagementComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IntakeManagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
