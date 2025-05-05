import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LimitExcededComponent } from './limit-exceded.component';

describe('LimitExcededComponent', () => {
  let component: LimitExcededComponent;
  let fixture: ComponentFixture<LimitExcededComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [LimitExcededComponent]
    });
    fixture = TestBed.createComponent(LimitExcededComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
