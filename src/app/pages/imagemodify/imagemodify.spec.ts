import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Imagemodify } from './imagemodify';

describe('Imagemodify', () => {
  let component: Imagemodify;
  let fixture: ComponentFixture<Imagemodify>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Imagemodify],
    }).compileComponents();

    fixture = TestBed.createComponent(Imagemodify);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
