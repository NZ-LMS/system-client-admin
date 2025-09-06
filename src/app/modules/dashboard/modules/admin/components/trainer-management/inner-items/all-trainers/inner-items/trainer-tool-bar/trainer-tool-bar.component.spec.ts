import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrainerToolBarComponent } from './trainer-tool-bar.component';

describe('TrainerToolBarComponent', () => {
  let component: TrainerToolBarComponent;
  let fixture: ComponentFixture<TrainerToolBarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrainerToolBarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrainerToolBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
