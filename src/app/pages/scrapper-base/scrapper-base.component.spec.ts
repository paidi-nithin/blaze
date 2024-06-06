import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScrapperBaseComponent } from './scrapper-base.component';

describe('ScrapperBaseComponent', () => {
  let component: ScrapperBaseComponent;
  let fixture: ComponentFixture<ScrapperBaseComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ScrapperBaseComponent]
    });
    fixture = TestBed.createComponent(ScrapperBaseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
