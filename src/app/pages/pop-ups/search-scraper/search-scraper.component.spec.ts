import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchScraperComponent } from './search-scraper.component';

describe('SearchScraperComponent', () => {
  let component: SearchScraperComponent;
  let fixture: ComponentFixture<SearchScraperComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SearchScraperComponent]
    });
    fixture = TestBed.createComponent(SearchScraperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
