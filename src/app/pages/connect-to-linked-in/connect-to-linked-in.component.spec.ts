import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConnectToLinkedInComponent } from './connect-to-linked-in.component';

describe('ConnectToLinkedInComponent', () => {
  let component: ConnectToLinkedInComponent;
  let fixture: ComponentFixture<ConnectToLinkedInComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ConnectToLinkedInComponent]
    });
    fixture = TestBed.createComponent(ConnectToLinkedInComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
