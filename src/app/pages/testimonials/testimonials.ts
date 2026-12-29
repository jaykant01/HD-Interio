import { Component, signal } from '@angular/core';
import content from '../../data/content.json';
import { Cta } from '../../components/cta/cta';
import { QuoteCard } from '../../components/quote-card/quote-card';
import { VideoFrame } from '../../components/video-frame/video-frame';

import { Reveal } from '../../core/reveal';

@Component({
  imports: [Reveal, QuoteCard, VideoFrame, Cta],
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.css',
})
export default class Testimonials {
  protected readonly sample = content.sampleContent;
  protected readonly items = content.testimonials;
  protected readonly index = signal(0);
}
