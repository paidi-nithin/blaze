import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateCampaignComponent } from './update-campaign.component';

describe('UpdateCampaignComponent', () => {
  let component: UpdateCampaignComponent;
  let fixture: ComponentFixture<UpdateCampaignComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UpdateCampaignComponent]
    });
    fixture = TestBed.createComponent(UpdateCampaignComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
