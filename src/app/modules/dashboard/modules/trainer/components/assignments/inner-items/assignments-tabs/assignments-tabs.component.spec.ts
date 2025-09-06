import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssignmentsTabsComponent } from './assignments-tabs.component';

describe('AssignmentsTabsComponent', () => {
  let component: AssignmentsTabsComponent;
  let fixture: ComponentFixture<AssignmentsTabsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AssignmentsTabsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AssignmentsTabsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
