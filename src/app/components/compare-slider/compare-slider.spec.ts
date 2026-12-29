import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompareSlider } from './compare-slider';

describe('CompareSlider', () => {
  let component: CompareSlider;
  let fixture: ComponentFixture<CompareSlider>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompareSlider]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CompareSlider);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
