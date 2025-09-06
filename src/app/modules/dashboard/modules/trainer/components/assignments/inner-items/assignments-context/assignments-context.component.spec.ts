import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssignmentsContextComponent } from './assignments-context.component';

describe('AssignmentsContextComponent', () => {
  let component: AssignmentsContextComponent;
  let fixture: ComponentFixture<AssignmentsContextComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AssignmentsContextComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AssignmentsContextComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
