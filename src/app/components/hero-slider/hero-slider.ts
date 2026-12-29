import {
  Component,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { parseVideo } from '../../core/video-url';
import content from '../../data/content.json';

@Component({
  selector: 'app-hero-slider',
  imports: [RouterLink],
  templateUrl: './hero-slider.html',
  styleUrl: './hero-slider.css',
})
export class HeroSlider {
  protected readonly slides = content.heroSlides.map((slide) => {
    const video = parseVideo(slide.video);
    return { ...slide, file: video?.kind === 'file' ? video.src : '' };
  });
  protected readonly index = signal(0);
  protected readonly playing = signal(
    !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
  );

  private readonly video = viewChild<ElementRef<HTMLVideoElement>>('video');

  constructor() {
    effect(() => {
      const video = this.video()?.nativeElement;
      if (!video) return;
      video.muted = true;
      if (this.playing())
        void video.play().catch((error: Error) => {
          // A slide change aborts a pending play(); only a browser block should stop the show.
          if (error.name === 'NotAllowedError') this.playing.set(false);
        });
      else video.pause();
    });
    const timer = setInterval(() => {
      if (this.playing()) this.index.update((i) => (i + 1) % this.slides.length);
    }, 6000);
    inject(DestroyRef).onDestroy(() => clearInterval(timer));
  }

  protected show(i: number): void {
    this.index.set(i);
    this.playing.set(false);
  }
}
