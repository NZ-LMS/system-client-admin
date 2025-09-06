import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllSuccessStoryComponent } from './all-success-story.component';

describe('AllSuccessStoryComponent', () => {
  let component: AllSuccessStoryComponent;
  let fixture: ComponentFixture<AllSuccessStoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AllSuccessStoryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AllSuccessStoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
