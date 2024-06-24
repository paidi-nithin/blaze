import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IncompleteDetailsComponent } from './incomplete-details.component';

describe('IncompleteDetailsComponent', () => {
  let component: IncompleteDetailsComponent;
  let fixture: ComponentFixture<IncompleteDetailsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [IncompleteDetailsComponent]
    });
    fixture = TestBed.createComponent(IncompleteDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
