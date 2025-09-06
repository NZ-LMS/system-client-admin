import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FaqToolBarComponent } from './faq-tool-bar.component';

describe('FaqToolBarComponent', () => {
  let component: FaqToolBarComponent;
  let fixture: ComponentFixture<FaqToolBarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FaqToolBarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FaqToolBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
