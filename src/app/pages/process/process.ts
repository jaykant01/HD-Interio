import { Component } from '@angular/core';
import content from '../../data/content.json';
import { Cta } from '../../components/cta/cta';

import { Reveal } from '../../core/reveal';

@Component({
  imports: [Reveal, Cta],
  templateUrl: './process.html',
  styleUrl: './process.css',
})
export default class Process {
  protected readonly steps = content.process;

  protected goTo(index: number): void {
    const step = document.getElementById('step-' + index);
    step?.focus({ preventScroll: true });
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    step?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
  }
}
