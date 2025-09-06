import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UnseenMailsComponent } from './unseen-mails.component';

describe('UnseenMailsComponent', () => {
  let component: UnseenMailsComponent;
  let fixture: ComponentFixture<UnseenMailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UnseenMailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UnseenMailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
