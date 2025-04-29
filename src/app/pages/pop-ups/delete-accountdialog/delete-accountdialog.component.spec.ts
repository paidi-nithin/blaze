import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeleteAccountdialogComponent } from './delete-accountdialog.component';

describe('DeleteAccountdialogComponent', () => {
  let component: DeleteAccountdialogComponent;
  let fixture: ComponentFixture<DeleteAccountdialogComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DeleteAccountdialogComponent]
    });
    fixture = TestBed.createComponent(DeleteAccountdialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
