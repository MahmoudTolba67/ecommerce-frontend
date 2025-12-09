import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Subcategoryofproducts } from './subcategoryofproducts';

describe('Subcategoryofproducts', () => {
  let component: Subcategoryofproducts;
  let fixture: ComponentFixture<Subcategoryofproducts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Subcategoryofproducts]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Subcategoryofproducts);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
