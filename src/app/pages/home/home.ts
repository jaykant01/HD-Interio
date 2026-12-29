import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import content from '../../data/content.json';
import { VideoFrame } from '../../components/video-frame/video-frame';
import { Cta } from '../../components/cta/cta';
import { ProjectCard } from '../../components/project-card/project-card';

import { CompareSlider } from '../../components/compare-slider/compare-slider';
import { HeroSlider } from '../../components/hero-slider/hero-slider';
import { QuoteCarousel } from '../../components/quote-carousel/quote-carousel';

import { ReelRing } from '../../components/reel-ring/reel-ring';

import { Reveal } from '../../core/reveal';

@Component({
  imports: [
    Reveal,
    ReelRing,
    CompareSlider,
    HeroSlider,
    QuoteCarousel,
    RouterLink,
    VideoFrame,
    ProjectCard,
    Cta,
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export default class Home {
  protected readonly data = content;
}
