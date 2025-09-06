import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrainerViewLogComponent } from './trainer-view-log.component';

describe('TrainerViewLogComponent', () => {
  let component: TrainerViewLogComponent;
  let fixture: ComponentFixture<TrainerViewLogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrainerViewLogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrainerViewLogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
