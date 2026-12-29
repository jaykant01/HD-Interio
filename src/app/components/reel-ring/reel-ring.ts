import {
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  signal,
  viewChildren,
} from '@angular/core';
import content from '../../data/content.json';
import { VideoFrame } from '../video-frame/video-frame';

const DEGREES_PER_MS = 0.012; // one full turn every 30 seconds

@Component({
  selector: 'app-reel-ring',
  imports: [VideoFrame],
  templateUrl: './reel-ring.html',
  styleUrl: './reel-ring.css',
})
export class ReelRing {
  protected readonly reels = content.reels;
  protected readonly step = 360 / this.reels.length;
  protected readonly angle = signal(0);
  protected readonly paused = signal(
    !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
  );
  protected readonly hovering = signal(false);
  protected readonly focused = signal(false);
  protected readonly dragging = signal(false);
  protected readonly front = computed(() => {
    const count = this.reels.length;
    return ((Math.round(-this.angle() / this.step) % count) + count) % count;
  });

  private readonly frames = viewChildren(VideoFrame);
  private drag: { x: number; angle: number } | null = null;

  constructor() {
    const destroyRef = inject(DestroyRef);
    let visible = true;
    if (typeof IntersectionObserver !== 'undefined') {
      const observer = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
      observer.observe(inject<ElementRef<HTMLElement>>(ElementRef).nativeElement);
      destroyRef.onDestroy(() => observer.disconnect());
    }

    let last: number | undefined;
    let id = 0;
    const tick = (now: number) => {
      const held = !visible || this.paused() || this.hovering() || this.focused() || this.drag;
      if (!held && last !== undefined) this.angle.update((a) => a - (now - last!) * DEGREES_PER_MS);
      last = now;
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    destroyRef.onDestroy(() => cancelAnimationFrame(id));
  }

  /** Degrees between a card and the viewer: 0 is facing front, 180 is at the back. */
  protected away(i: number): number {
    const turned = (((i * this.step + this.angle()) % 360) + 360) % 360;
    return Math.min(turned, 360 - turned);
  }

  /** Stops the ring and turns it the short way round until card `i` faces the viewer. */
  protected show(i: number): void {
    this.paused.set(true);
    const difference = ((((-i * this.step - this.angle()) % 360) + 540) % 360) - 180;
    this.angle.update((a) => a + difference);
    this.frames().forEach((frame, index) => index !== i && frame.stop());
  }

  /** Only keyboard focus holds the ring; a mouse click on a button must not freeze it. */
  protected focus(event: FocusEvent): void {
    this.focused.set((event.target as HTMLElement).matches(':focus-visible'));
  }

  protected toggle(): void {
    this.hovering.set(false);
    this.focused.set(false);
    if (this.paused()) this.frames().forEach((frame) => frame.stop());
    this.paused.update((p) => !p);
  }

  protected hover(event: PointerEvent, over: boolean): void {
    if (event.pointerType === 'mouse') this.hovering.set(over);
  }

  protected press(event: PointerEvent): void {
    this.drag = { x: event.clientX, angle: this.angle() };
  }

  protected move(event: PointerEvent): void {
    if (!this.drag) return;
    if (!event.buttons) return this.release();
    const distance = event.clientX - this.drag.x;
    if (!this.dragging() && Math.abs(distance) < 8) return; // still a click
    this.dragging.set(true);
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
    this.angle.set(this.drag.angle + distance * 0.3);
  }

  protected release(): void {
    if (this.dragging()) this.show(this.front());
    this.drag = null;
    this.dragging.set(false);
  }
}
