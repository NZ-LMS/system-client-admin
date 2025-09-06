import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CofugurationsTableComponent } from './cofugurations-table.component';

describe('CofugurationsTableComponent', () => {
  let component: CofugurationsTableComponent;
  let fixture: ComponentFixture<CofugurationsTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CofugurationsTableComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CofugurationsTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
