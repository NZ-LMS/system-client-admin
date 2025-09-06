import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewSuccessStoryComponent } from './view-success-story.component';

describe('ViewSuccessStoryComponent', () => {
  let component: ViewSuccessStoryComponent;
  let fixture: ComponentFixture<ViewSuccessStoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewSuccessStoryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewSuccessStoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
