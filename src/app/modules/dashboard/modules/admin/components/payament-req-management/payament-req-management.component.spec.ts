import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PayamentReqManagementComponent } from './payament-req-management.component';

describe('PayamentReqManagementComponent', () => {
  let component: PayamentReqManagementComponent;
  let fixture: ComponentFixture<PayamentReqManagementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PayamentReqManagementComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PayamentReqManagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
