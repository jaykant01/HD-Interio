import {
  Component,
  computed,
  effect,
  ElementRef,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { parseVideo } from '../../core/video-url';

@Component({
  selector: 'app-video-frame',
  host: { class: 'relative block aspect-video overflow-hidden rounded-2xl bg-cream' },
  templateUrl: './video-frame.html',
  styleUrl: './video-frame.css',
})
export class VideoFrame {
  readonly url = input('');
  readonly poster = input.required<string>();
  readonly title = input.required<string>();

  readonly played = output<void>();

  private readonly sanitizer = inject(DomSanitizer);
  protected readonly playing = signal(false);
  private readonly player = viewChild<ElementRef<HTMLElement>>('player');
  protected readonly video = computed(() => parseVideo(this.url()));
  // Only URLs rebuilt by parseVideo from a validated ID are trusted here.
  protected readonly embed = computed(() =>
    this.sanitizer.bypassSecurityTrustResourceUrl(this.video()?.src ?? 'about:blank'),
  );

  stop(): void {
    this.playing.set(false);
  }

  protected play(): void {
    this.playing.set(true);
    this.played.emit();
  }

  constructor() {
    // Play removes its own button, so move focus to the player that replaces it.
    effect(() => this.player()?.nativeElement.focus({ preventScroll: true }));
  }
}
