import { TestBed } from '@angular/core/testing';

import { ExportexceclService } from './exportexcecl.service';

describe('ExportexceclService', () => {
  let service: ExportexceclService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ExportexceclService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
