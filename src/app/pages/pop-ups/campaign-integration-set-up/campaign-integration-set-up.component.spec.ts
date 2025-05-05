import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignIntegrationSetUpComponent } from './campaign-integration-set-up.component';

describe('CampaignIntegrationSetUpComponent', () => {
  let component: CampaignIntegrationSetUpComponent;
  let fixture: ComponentFixture<CampaignIntegrationSetUpComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CampaignIntegrationSetUpComponent]
    });
    fixture = TestBed.createComponent(CampaignIntegrationSetUpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
