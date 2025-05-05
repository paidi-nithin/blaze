import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShareCampaignModalComponent } from './share-campaign-modal.component';

describe('ShareCampaignModalComponent', () => {
  let component: ShareCampaignModalComponent;
  let fixture: ComponentFixture<ShareCampaignModalComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ShareCampaignModalComponent]
    });
    fixture = TestBed.createComponent(ShareCampaignModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
