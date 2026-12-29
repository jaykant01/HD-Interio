import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReelRing } from './reel-ring';

describe('ReelRing', () => {
  let component: ReelRing;
  let fixture: ComponentFixture<ReelRing>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReelRing]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReelRing);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
