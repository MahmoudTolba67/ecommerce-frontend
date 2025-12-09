import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Catofsubcategory } from './catofsubcategory';

describe('Catofsubcategory', () => {
  let component: Catofsubcategory;
  let fixture: ComponentFixture<Catofsubcategory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Catofsubcategory]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Catofsubcategory);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
