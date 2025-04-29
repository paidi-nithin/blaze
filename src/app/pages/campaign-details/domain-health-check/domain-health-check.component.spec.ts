import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DomainHealthCheckComponent } from './domain-health-check.component';

describe('DomainHealthCheckComponent', () => {
  let component: DomainHealthCheckComponent;
  let fixture: ComponentFixture<DomainHealthCheckComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DomainHealthCheckComponent]
    });
    fixture = TestBed.createComponent(DomainHealthCheckComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
