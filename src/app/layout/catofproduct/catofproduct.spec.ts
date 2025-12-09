import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Catofproduct } from './catofproduct';

describe('Catofproduct', () => {
  let component: Catofproduct;
  let fixture: ComponentFixture<Catofproduct>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Catofproduct]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Catofproduct);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
