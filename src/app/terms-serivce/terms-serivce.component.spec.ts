import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TermsSerivceComponent } from './terms-serivce.component';

describe('TermsSerivceComponent', () => {
  let component: TermsSerivceComponent;
  let fixture: ComponentFixture<TermsSerivceComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TermsSerivceComponent]
    });
    fixture = TestBed.createComponent(TermsSerivceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
