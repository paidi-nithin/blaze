import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectConnectOptionComponent } from './select-connect-option.component';

describe('SelectConnectOptionComponent', () => {
  let component: SelectConnectOptionComponent;
  let fixture: ComponentFixture<SelectConnectOptionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SelectConnectOptionComponent]
    });
    fixture = TestBed.createComponent(SelectConnectOptionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
