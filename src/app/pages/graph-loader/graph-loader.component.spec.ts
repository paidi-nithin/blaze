import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GraphLoaderComponent } from './graph-loader.component';

describe('GraphLoaderComponent', () => {
  let component: GraphLoaderComponent;
  let fixture: ComponentFixture<GraphLoaderComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GraphLoaderComponent]
    });
    fixture = TestBed.createComponent(GraphLoaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
