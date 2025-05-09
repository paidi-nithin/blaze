import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppPasswordsComponent } from './app-passwords.component';

describe('AppPasswordsComponent', () => {
  let component: AppPasswordsComponent;
  let fixture: ComponentFixture<AppPasswordsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AppPasswordsComponent]
    });
    fixture = TestBed.createComponent(AppPasswordsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
