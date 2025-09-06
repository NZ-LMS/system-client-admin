import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IntakeContextComponent } from './intake-context.component';

describe('IntakeContextComponent', () => {
  let component: IntakeContextComponent;
  let fixture: ComponentFixture<IntakeContextComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IntakeContextComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IntakeContextComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
