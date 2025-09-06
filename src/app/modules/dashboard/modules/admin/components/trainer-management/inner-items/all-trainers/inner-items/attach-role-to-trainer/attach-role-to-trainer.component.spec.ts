import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AttachRoleToTrainerComponent } from './attach-role-to-trainer.component';

describe('AttachRoleToTrainerComponent', () => {
  let component: AttachRoleToTrainerComponent;
  let fixture: ComponentFixture<AttachRoleToTrainerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AttachRoleToTrainerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AttachRoleToTrainerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
