import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WeeklyReportsComponent } from './weekly-reports.component';

describe('WeeklyReportsComponent', () => {
  let component: WeeklyReportsComponent;
  let fixture: ComponentFixture<WeeklyReportsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [WeeklyReportsComponent]
    });
    fixture = TestBed.createComponent(WeeklyReportsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
