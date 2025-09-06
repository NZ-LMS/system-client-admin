import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllIntakesComponent } from './all-intakes.component';

describe('AllIntakesComponent', () => {
  let component: AllIntakesComponent;
  let fixture: ComponentFixture<AllIntakesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AllIntakesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AllIntakesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
