import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WarmupHealthCheckComponent } from './warmup-health-check.component';

describe('WarmupHealthCheckComponent', () => {
  let component: WarmupHealthCheckComponent;
  let fixture: ComponentFixture<WarmupHealthCheckComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [WarmupHealthCheckComponent]
    });
    fixture = TestBed.createComponent(WarmupHealthCheckComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
