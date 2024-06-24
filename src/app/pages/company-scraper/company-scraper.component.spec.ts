import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompanyScraperComponent } from './company-scraper.component';

describe('CompanyScraperComponent', () => {
  let component: CompanyScraperComponent;
  let fixture: ComponentFixture<CompanyScraperComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CompanyScraperComponent]
    });
    fixture = TestBed.createComponent(CompanyScraperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
