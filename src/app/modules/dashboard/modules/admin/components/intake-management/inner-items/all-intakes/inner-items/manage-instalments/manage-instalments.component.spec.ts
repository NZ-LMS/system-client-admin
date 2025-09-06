import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageInstalmentsComponent } from './manage-instalments.component';

describe('ManageInstalmentsComponent', () => {
  let component: ManageInstalmentsComponent;
  let fixture: ComponentFixture<ManageInstalmentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManageInstalmentsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManageInstalmentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
