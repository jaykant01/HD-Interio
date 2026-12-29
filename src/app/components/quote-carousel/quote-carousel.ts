import { Component, signal } from '@angular/core';
import content from '../../data/content.json';

@Component({
  selector: 'app-quote-carousel',
  templateUrl: './quote-carousel.html',
  styleUrl: './quote-carousel.css',
})
export class QuoteCarousel {
  protected readonly items = content.testimonials;
  protected readonly sample = content.sampleContent;
  protected readonly index = signal(0);

  protected move(step: number): void {
    this.index.update((i) => (i + step + this.items.length) % this.items.length);
  }
}
