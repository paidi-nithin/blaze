import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScrapperTittleIntailiserComponent } from './scrapper-tittle-intailiser.component';

describe('ScrapperTittleIntailiserComponent', () => {
  let component: ScrapperTittleIntailiserComponent;
  let fixture: ComponentFixture<ScrapperTittleIntailiserComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ScrapperTittleIntailiserComponent]
    });
    fixture = TestBed.createComponent(ScrapperTittleIntailiserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
