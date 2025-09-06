import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SeenMailsComponent } from './seen-mails.component';

describe('SeenMailsComponent', () => {
  let component: SeenMailsComponent;
  let fixture: ComponentFixture<SeenMailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SeenMailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SeenMailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
