import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllSucceessStoryRequestsComponent } from './all-succeess-story-requests.component';

describe('AllSucceessStoryRequestsComponent', () => {
  let component: AllSucceessStoryRequestsComponent;
  let fixture: ComponentFixture<AllSucceessStoryRequestsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AllSucceessStoryRequestsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AllSucceessStoryRequestsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
