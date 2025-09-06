import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StageTabTableComponent } from './stage-tab-table.component';

describe('StageTabTableComponent', () => {
  let component: StageTabTableComponent;
  let fixture: ComponentFixture<StageTabTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StageTabTableComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StageTabTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
