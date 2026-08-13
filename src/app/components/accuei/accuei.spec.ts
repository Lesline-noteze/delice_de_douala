import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Accuei } from './accuei';

describe('Accuei', () => {
  let component: Accuei;
  let fixture: ComponentFixture<Accuei>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Accuei],
    }).compileComponents();

    fixture = TestBed.createComponent(Accuei);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
