import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LaunchSettingsComponent } from './launch-settings.component';

describe('LaunchSettingsComponent', () => {
  let component: LaunchSettingsComponent;
  let fixture: ComponentFixture<LaunchSettingsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [LaunchSettingsComponent]
    });
    fixture = TestBed.createComponent(LaunchSettingsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
