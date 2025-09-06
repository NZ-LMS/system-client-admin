import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FaqStatusComponent } from './faq-status.component';

describe('FaqStatusComponent', () => {
  let component: FaqStatusComponent;
  let fixture: ComponentFixture<FaqStatusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FaqStatusComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FaqStatusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
