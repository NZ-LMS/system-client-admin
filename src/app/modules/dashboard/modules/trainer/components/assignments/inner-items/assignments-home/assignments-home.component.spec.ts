import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssignmentsHomeComponent } from './assignments-home.component';

describe('AssignmentsHomeComponent', () => {
  let component: AssignmentsHomeComponent;
  let fixture: ComponentFixture<AssignmentsHomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AssignmentsHomeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AssignmentsHomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
