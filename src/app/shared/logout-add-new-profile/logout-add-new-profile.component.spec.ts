import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LogoutAddNewProfileComponent } from './logout-add-new-profile.component';

describe('LogoutAddNewProfileComponent', () => {
  let component: LogoutAddNewProfileComponent;
  let fixture: ComponentFixture<LogoutAddNewProfileComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [LogoutAddNewProfileComponent]
    });
    fixture = TestBed.createComponent(LogoutAddNewProfileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
