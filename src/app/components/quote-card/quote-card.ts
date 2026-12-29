import { Component, input } from '@angular/core';
import content from '../../data/content.json';

@Component({
  selector: 'app-quote-card',
  host: { class: 'block' },
  templateUrl: './quote-card.html',
  styleUrl: './quote-card.css',
})
export class QuoteCard {
  readonly item = input.required<(typeof content.testimonials)[number]>();
}
