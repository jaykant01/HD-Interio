import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteCarousel } from './quote-carousel';

describe('QuoteCarousel', () => {
  let component: QuoteCarousel;
  let fixture: ComponentFixture<QuoteCarousel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuoteCarousel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QuoteCarousel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
