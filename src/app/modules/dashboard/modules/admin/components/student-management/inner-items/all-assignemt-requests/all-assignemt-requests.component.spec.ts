import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllAssignemtRequestsComponent } from './all-assignemt-requests.component';

describe('AllAssignemtRequestsComponent', () => {
  let component: AllAssignemtRequestsComponent;
  let fixture: ComponentFixture<AllAssignemtRequestsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AllAssignemtRequestsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AllAssignemtRequestsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
