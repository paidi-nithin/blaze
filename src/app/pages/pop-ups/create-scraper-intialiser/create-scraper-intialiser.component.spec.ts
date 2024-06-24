import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateScraperIntialiserComponent } from './create-scraper-intialiser.component';

describe('CreateScraperIntialiserComponent', () => {
  let component: CreateScraperIntialiserComponent;
  let fixture: ComponentFixture<CreateScraperIntialiserComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CreateScraperIntialiserComponent]
    });
    fixture = TestBed.createComponent(CreateScraperIntialiserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
