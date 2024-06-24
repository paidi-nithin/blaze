import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScraperSetupLoaderComponent } from './scraper-setup-loader.component';

describe('ScraperSetupLoaderComponent', () => {
  let component: ScraperSetupLoaderComponent;
  let fixture: ComponentFixture<ScraperSetupLoaderComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ScraperSetupLoaderComponent]
    });
    fixture = TestBed.createComponent(ScraperSetupLoaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
