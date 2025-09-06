import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OutstandingPaymentsListComponent } from './outstanding-payments-list.component';

describe('OutstandingPaymentsListComponent', () => {
  let component: OutstandingPaymentsListComponent;
  let fixture: ComponentFixture<OutstandingPaymentsListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OutstandingPaymentsListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OutstandingPaymentsListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
