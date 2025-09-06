import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewPaymentDataComponent } from './view-payment-data.component';

describe('ViewPaymentDataComponent', () => {
  let component: ViewPaymentDataComponent;
  let fixture: ComponentFixture<ViewPaymentDataComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewPaymentDataComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewPaymentDataComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
