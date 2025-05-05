import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchCampaignDailogComponent } from './search-campaign-dailog.component';

describe('SearchCampaignDailogComponent', () => {
  let component: SearchCampaignDailogComponent;
  let fixture: ComponentFixture<SearchCampaignDailogComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SearchCampaignDailogComponent]
    });
    fixture = TestBed.createComponent(SearchCampaignDailogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
