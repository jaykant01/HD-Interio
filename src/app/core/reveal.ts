import { DestroyRef, Directive, ElementRef, inject } from '@angular/core';

/** Fades an element up once, the first time it scrolls into view. It never hides it again. */
@Directive({ selector: '[appReveal]' })
export class Reveal {
  constructor() {
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    if (typeof IntersectionObserver === 'undefined') return;

    element.classList.add('reveal', 'reveal-wait');
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      element.classList.remove('reveal-wait');
      observer.disconnect();
    });
    observer.observe(element);
    inject(DestroyRef).onDestroy(() => observer.disconnect());
  }
}
