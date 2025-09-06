import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AttachSingleRoleToTrainerComponent } from './attach-single-role-to-trainer.component';

describe('AttachSingleRoleToTrainerComponent', () => {
  let component: AttachSingleRoleToTrainerComponent;
  let fixture: ComponentFixture<AttachSingleRoleToTrainerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AttachSingleRoleToTrainerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AttachSingleRoleToTrainerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
