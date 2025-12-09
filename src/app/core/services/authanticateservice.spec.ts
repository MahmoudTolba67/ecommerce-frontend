import { TestBed } from '@angular/core/testing';

import { Authanticateservice } from './authanticateservice';

describe('Authanticateservice', () => {
  let service: Authanticateservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Authanticateservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
