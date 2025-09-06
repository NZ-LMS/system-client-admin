import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssignmentsSingleAccordionComponent } from './assignments-single-accordion.component';

describe('AssignmentsSingleAccordionComponent', () => {
  let component: AssignmentsSingleAccordionComponent;
  let fixture: ComponentFixture<AssignmentsSingleAccordionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AssignmentsSingleAccordionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AssignmentsSingleAccordionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
