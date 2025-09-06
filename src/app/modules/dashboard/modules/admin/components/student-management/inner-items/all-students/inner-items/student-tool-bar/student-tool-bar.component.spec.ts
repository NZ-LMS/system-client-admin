import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentToolBarComponent } from './student-tool-bar.component';

describe('StudentToolBarComponent', () => {
  let component: StudentToolBarComponent;
  let fixture: ComponentFixture<StudentToolBarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentToolBarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudentToolBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
