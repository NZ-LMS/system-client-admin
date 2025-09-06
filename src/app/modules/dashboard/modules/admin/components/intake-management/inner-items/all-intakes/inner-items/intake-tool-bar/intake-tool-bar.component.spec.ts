import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IntakeToolBarComponent } from './intake-tool-bar.component';

describe('IntakeToolBarComponent', () => {
  let component: IntakeToolBarComponent;
  let fixture: ComponentFixture<IntakeToolBarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IntakeToolBarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IntakeToolBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
