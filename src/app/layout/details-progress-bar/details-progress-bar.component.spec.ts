import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailsProgressBarComponent } from './details-progress-bar.component';

describe('DetailsProgressBarComponent', () => {
  let component: DetailsProgressBarComponent;
  let fixture: ComponentFixture<DetailsProgressBarComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DetailsProgressBarComponent]
    });
    fixture = TestBed.createComponent(DetailsProgressBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
