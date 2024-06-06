import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SocialFieldComponent } from './social-field.component';

describe('SocialFieldComponent', () => {
  let component: SocialFieldComponent;
  let fixture: ComponentFixture<SocialFieldComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SocialFieldComponent]
    });
    fixture = TestBed.createComponent(SocialFieldComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
