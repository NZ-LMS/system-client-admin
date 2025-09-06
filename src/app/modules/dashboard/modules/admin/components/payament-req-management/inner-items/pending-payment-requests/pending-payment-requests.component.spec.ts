import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PendingPaymentRequestsComponent } from './pending-payment-requests.component';

describe('PendingPaymentRequestsComponent', () => {
  let component: PendingPaymentRequestsComponent;
  let fixture: ComponentFixture<PendingPaymentRequestsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PendingPaymentRequestsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PendingPaymentRequestsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
