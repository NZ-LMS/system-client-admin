import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SuccessStoryManagementComponent } from './success-story-management.component';

describe('SuccessStoryManagementComponent', () => {
  let component: SuccessStoryManagementComponent;
  let fixture: ComponentFixture<SuccessStoryManagementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SuccessStoryManagementComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SuccessStoryManagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
