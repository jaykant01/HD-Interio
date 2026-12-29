import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VideoFrame } from './video-frame';

describe('VideoFrame', () => {
  let component: VideoFrame;
  let fixture: ComponentFixture<VideoFrame>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VideoFrame]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VideoFrame);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
