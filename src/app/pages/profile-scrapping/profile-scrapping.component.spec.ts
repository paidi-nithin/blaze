import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfileScrappingComponent } from './profile-scrapping.component';

describe('ProfileScrappingComponent', () => {
  let component: ProfileScrappingComponent;
  let fixture: ComponentFixture<ProfileScrappingComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ProfileScrappingComponent]
    });
    fixture = TestBed.createComponent(ProfileScrappingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
