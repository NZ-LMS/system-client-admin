import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrainerStetusComponent } from './trainer-stetus.component';

describe('TrainerStetusComponent', () => {
  let component: TrainerStetusComponent;
  let fixture: ComponentFixture<TrainerStetusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrainerStetusComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrainerStetusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
