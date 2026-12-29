import { Component, ElementRef, inject, signal, viewChild, computed } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

const LINKS = [
  { path: '/', label: 'Home' },
  { path: '/process', label: 'Process' },
  { path: '/projects', label: 'Past Projects' },
  { path: '/about', label: 'About Us' },
  { path: '/testimonials', label: 'Testimonials' },
];

/** Pages that open on a photo. The booking page does not: half of its top is plain ivory. */
const PHOTO_PAGES = ['/', '/process', '/projects', '/about', '/testimonials'];

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  host: {
    class: 'sticky top-0 z-20 block',
    '[class.clear]': 'clear()',
    '(window:scroll)': 'onScroll()',
    '(keydown.escape)': 'close()',
    '(focusout)': 'leave($event)',
    '(document:pointerdown)': 'outside($event)',
    '(window:popstate)': 'open.set(false)',
  },
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  protected readonly links = LINKS;
  protected readonly open = signal(false);

  private readonly toggle = viewChild.required<ElementRef<HTMLElement>>('toggle');

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected outside(event: PointerEvent): void {
    if (!this.host.nativeElement.contains(event.target as Node)) this.open.set(false);
  }

  private readonly overPhoto = signal(false);
  private readonly scrolled = signal(window.scrollY > 40);
  /** See-through only over a photo header, before scrolling and with the menu shut. */
  protected readonly clear = computed(() => this.overPhoto() && !this.scrolled() && !this.open());

  constructor() {
    inject(Router)
      .events.pipe(takeUntilDestroyed())
      .subscribe((event) => {
        if (event instanceof NavigationEnd) {
          this.overPhoto.set(PHOTO_PAGES.includes(event.urlAfterRedirects.split(/[?#]/)[0]));
        }
      });
  }

  protected onScroll(): void {
    this.scrolled.set(window.scrollY > 40);
  }

  protected leave(event: FocusEvent): void {
    const next = event.relatedTarget as Node | null;
    if (next && !(event.currentTarget as HTMLElement).contains(next)) this.open.set(false);
  }

  protected close(): void {
    if (!this.open()) return;
    this.open.set(false);
    this.toggle().nativeElement.focus();
  }
}
