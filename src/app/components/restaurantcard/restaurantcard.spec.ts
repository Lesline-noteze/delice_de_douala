import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Restaurantcard } from './restaurantcard';

describe('Restaurantcard', () => {
  let component: Restaurantcard;
  let fixture: ComponentFixture<Restaurantcard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Restaurantcard],
    }).compileComponents();

    fixture = TestBed.createComponent(Restaurantcard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
