import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TabelLoaderComponent } from './tabel-loader.component';

describe('TabelLoaderComponent', () => {
  let component: TabelLoaderComponent;
  let fixture: ComponentFixture<TabelLoaderComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TabelLoaderComponent]
    });
    fixture = TestBed.createComponent(TabelLoaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
